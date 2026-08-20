# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

`bc-igosha` is a core dashboard framework consumed as a **git submodule** by host projects (e.g. `oks-directory/frontend`, which is one level up from this directory). It is not a standalone app — it has no build/lint/test scripts of its own; those commands live in the host project's `package.json`, which resolves `@core/*` → `bc-igosha/src/*` via `aliases.ts` (see README.md "Подключение к проекту" for the full wiring: workspaces, vite alias, tsconfig paths, `.env`).

`packages/bc-vue-ui` is a nested submodule (the UI component library, `@bibizyanki/bc-vue-ui`) — it has its own CLAUDE.md.

Read `README.md` first — it documents the public API (`bootstrap()`, `useCrud`, `useSchemaForm`, `useRequestGroup`, shared UI components) in detail with usage examples. This file focuses on internals and non-obvious behavior that the README doesn't cover.

## Architecture

Feature-sliced-ish layout under `src/`:
- `app/` — router factory (`createCoreRouter`), default layout, i18n
- `entities/session/` — auth/user stores, permissions, the shared `apiAuth` axios instance, `useRequest`
- `features/auth/`, `features/crud/` — `useAuthService`, `useCrud`, `useFilters`, `useSchemaForm`
- `shared/config/` — `APP`, `API_PATHS`, `AUTH`, `sidebarConfig` — plain mutable objects, populated by `bootstrap()` via `Object.assign`/`splice`, then read anywhere via direct import
- `widgets/` — `EntityBlock`, `EntityModal`, `EntityPreload` (generic entity display/edit widgets)

### bootstrap() (`src/bootstrap.ts`)

Single entry point: creates the Vue app, Pinia, router, i18n, installs `bc-vue-ui` (`initBcUi`) and the `v-can` directive, then mounts to `#bc`.

- `setupRouter` callback runs **before** `app.use(router)` deliberately — Vue Router resolves the initial URL synchronously inside `install()`, so any `router.addRoute()` call from `setupRouter` must land before that install or the initial navigation falls through to the `NotFound` catch-all.
- Throws synchronously if `options.app` or `options.sidebarSections` is missing — fails fast before mount rather than rendering a broken shell.

### Auth flow

- `useAuthStore` (`entities/session/model/auth.store.ts`) holds the access token in memory + `localStorage`, self-schedules its own refresh via `setTimeout` (fires ~`tokenBufferSeconds` before expiry — see `getTokenRefreshDelay`), and syncs across browser tabs via the `storage` event (`subscribeToTokenChanges`).
- `initAuth()` resolution order: valid in-memory token → valid `localStorage` token → refresh via httpOnly cookie (`AUTH.getEndpoint('refresh')`, `withCredentials: true`) → give up and clear local state.
- `apiAuth` (`entities/session/api/apiAuth.ts`) is the axios instance all API calls go through: request interceptor attaches the bearer token; response interceptor catches 401s, triggers a single `refreshAccessToken()`, and queues/replays any requests that 401'd concurrently while the refresh is in flight (`isRefreshing` + `pendingQueue`) — avoids a refresh stampede.
- Router guard (`app/router/index.ts`) only runs on routes nested under the default layout (`isLayoutRoute` check) and is skipped when `route.meta.requiresAuth === false`. After confirming auth, it awaits `!useUserStore().pending` before checking `route.meta.permissions` (single or array via `can`/`canAny`) — redirects unauthenticated users to `toLogin()` (or a custom `onUnauthenticated` handler passed to `bootstrap`), and unauthorized-but-authenticated users to the `NotFound` route (not a 403 page — deliberately doesn't reveal the route exists).

### useCrud (`features/crud/useCrud.ts`)

Generic CRUD composable keyed by an `entity` string used to derive default permission names (`{entity}:view_all`, `:view`, `:create`, `:update`, `:delete`). Each method (`fetchAll`/`fetchOne`/`create`/`update`/`remove`) has its own `pending` ref plus a combined `pending` computed; permission checks and path can be overridden per-method via the `methods` option. Requests go through `useRequest()`, which gates on `checkPermission` and (if `group` is passed) increments/decrements a shared counter consumed by `useRequestGroup` — this is how multiple independent `useCrud`/`useSchemaForm` calls on one page share a single loading skeleton.

## Conventions worth knowing

- Permission strings follow `resource:action` (e.g. `counterparties:create`, `roles:edit`). `v-can` directive and `usePermissions()` (`can`/`canAny`/`canAll`) both consume this format.
- All entities are keyed by `uuid`, not numeric `id`.
- List responses are expected in `{ data: [...], meta: { totalItems, totalPages, currentPage } }` shape (see `resolveList`/`pagination` in `useCrud`); `useSchemaForm` expects Django REST Framework's `OPTIONS` response shape.
