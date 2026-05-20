# bc-igosha — Core Dashboard

Базовый шаблон дашборда для проектов. Содержит авторизацию, лейаут, роутинг, shared-утилиты и UI-библиотеку. Подключается как git submodule.

---

## Что внутри

```
src/
├── app/
│   ├── layouts/          # дефолтный лейаут (сайдбар + шапка)
│   ├── router/           # createCoreRouter() — фабрика роутера с auth guard
│   └── i18n/             # vue-i18n (ru / kk)
├── entities/session/     # авторизация: auth store, user store, permissions
├── features/
│   ├── auth/             # useAuthService
│   └── crud/             # useCrud, useFilters, useSchemaForm
├── shared/
│   ├── config/           # app, auth, api, sidebar конфиги (мутируются через bootstrap)
│   ├── lib/              # утилиты
│   ├── types/            # TypeScript типы
│   ├── ui/               # shared компоненты
│   └── assets/           # шрифты, стили
├── pages/
│   ├── NotFound.vue
│   └── ServiceUnavailable.vue
└── bootstrap.ts          # точка входа
aliases.ts                # vite-алиасы для подключения в родителе
packages/
└── bc-vue-ui/            # UI-библиотека (submodule)
```

---

## Подключение к проекту

### 1. Добавить как submodule

```bash
git submodule add git@github.com:chigan0/bc-igosha.git bc-embedded
git submodule update --init --recursive
```

`--recursive` подтянет `bc-vue-ui` внутри bc-embedded.

### 2. package.json — workspaces

Добавить в корневой `package.json`:

```json
{
  "workspaces": ["bc-embedded"]
}
```

Это объединит зависимости bc-embedded с корневыми в один `node_modules`.

Также добавить в `dependencies` всё из `peerDependencies` bc-embedded:

```json
"dependencies": {
  "@heroicons/vue": "^2.2.0",
  "axios": "^1.11.0",
  "pinia": "^3.0.3",
  "vue": "^3.5.0",
  "vue-i18n": "^11.3.0",
  "vue-router": "^4.5.0"
}
```

Затем:

```bash
npm install
```

### 3. vite.config.ts

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { aliases } from './bc-embedded/aliases'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: aliases,
  },
})
```

`aliases` из bc-embedded задаёт `@core` → `bc-embedded/src` и `@bibizyanki/bc-vue-ui`.

### 4. tsconfig.app.json

```json
{
  "extends": "@vue/tsconfig/tsconfig.dom.json",
  "include": [
    "env.d.ts",
    "src/**/*",
    "src/**/*.vue",
    "bc-embedded/src/**/*",
    "bc-embedded/src/**/*.vue",
    "bc-embedded/packages/bc-vue-ui/**/*",
    "bc-embedded/packages/bc-vue-ui/**/*.vue"
  ],
  "compilerOptions": {
    "paths": {
      "@core/*": ["./bc-embedded/src/*"],
      "@bibizyanki/bc-vue-ui": ["./bc-embedded/packages/bc-vue-ui/index.ts"],
      "@bibizyanki/bc-vue-ui/*": ["./bc-embedded/packages/bc-vue-ui/*"]
    }
  }
}
```

### 5. .env

Скопировать `bc-embedded/env.example` в `.env.development`:

```bash
cp bc-embedded/env.example .env.development
```

| Переменная | Описание |
|---|---|
| `VITE_API_BASE_URL` | URL основного backend API |
| `VITE_AUTH_BASE_URL` | URL сервиса аутентификации |
| `VITE_AUTH_LOGIN_URL` | Страница логина |
| `VITE_PROFILE_URL` | Страница профиля |

### 6. src/main.ts

```ts
import { bootstrap } from '@core/bootstrap'
import { HomeIcon } from '@heroicons/vue/24/outline'
import routes from './app/router'

bootstrap({
  routes,
  defaultRedirect: '/home',
  app: {
    name: 'Название проекта',
    brand: 'project-brand',
  },
  sidebarSections: [
    {
      items: [
        { title: 'Главная', icon: HomeIcon, to: '/home' },
      ],
    },
  ],
})
```

### 7. src/app/router/index.ts

```ts
import type { RouteRecordRaw } from 'vue-router'
import Home from '../../../pages/Home.vue'

const routes: RouteRecordRaw[] = [
  { path: '/home', name: 'Home', component: Home },
]

export default routes
```

---

## bootstrap() — API

```ts
bootstrap({
  routes: RouteRecordRaw[]        // маршруты проекта (обязательно)
  app: {                          // конфиг приложения (обязательно)
    name: string                  // название — отображается в сайдбаре, логине
    brand: string                 // идентификатор бренда
  }
  sidebarSections: SidebarSection[] // пункты сайдбара (обязательно)
  defaultRedirect?: string        // куда редиректить с '/' (default: '/')
  apiPaths?: Record<string, string> // расширение API_PATHS (опционально)
  plugins?: Plugin[]              // дополнительные Vue плагины (опционально)
})
```

Если `app` или `sidebarSections` не переданы — выбросит ошибку до маунта приложения.

`bootstrap` автоматически подключает: pinia, router, i18n, bc-vue-ui, директиву `v-can`.

---

## Доступ к конфигу из любого места

После вызова `bootstrap()` конфиги доступны через прямой импорт:

```ts
import { APP } from '@core/shared/config'        // APP.name, APP.brand
import { API_PATHS } from '@core/shared/config'   // API_PATHS.ping, API_PATHS.me + свои
import { sidebarConfig } from '@core/shared/config'
```

---

## Авторизация

SSO через внешний сервис на базе JWT.

**Поток:**
1. `router.beforeEach` → `useAuthStore().initAuth()`
2. `initAuth` ищет токен: память → `localStorage` → refresh через cookie
3. Нет токена → редирект на `VITE_AUTH_LOGIN_URL?next=...`
4. Токен автообновляется за 10 секунд до истечения
5. Синхронизация между вкладками через `storage` event

При 401: axios перехватывает, ставит очередь, делает refresh, повторяет запросы.

```ts
import { useAuthStore, useUserStore } from '@core/entities/session'
```

---

## Права доступа

```ts
import { usePermissions } from '@core/entities/session'

const { can, canAny, canAll } = usePermissions()

can('counterparties:create')
canAny(['roles:edit', 'users:edit'])
```

```html
<bc-btn v-can="'counterparties:delete'">Удалить</bc-btn>
```

---

## useCrud

```ts
import { useCrud } from '@core/features/crud'

const { rows, fetchAll, createItem, updateItem, deleteItem, fetchPending } =
  useCrud<MyEntity>({
    apiPath: 'my-entities/',
    mapItem: mapMyEntity,
  })
```

---

## Обновление core

```bash
git submodule update --remote bc-embedded
```

TypeScript сразу покажет ошибки если core поменял интерфейс.
