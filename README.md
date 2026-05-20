# bc-embedded — Core Dashboard

Базовый шаблон дашборда для всех проектов. Содержит авторизацию, лейаут, shared-утилиты и UI-библиотеку. Проекты подключают его как git submodule и наследуют конфигурацию.

**Главная идея:** один раз настроил — все проекты обновляются через `git submodule update --remote`.

---

## Что внутри

```
src/
├── app/
│   ├── layouts/          # дефолтный лейаут (сайдбар + шапка)
│   ├── router/           # createCoreRouter() — фабрика роутера с auth guard
│   └── i18n/             # настройка vue-i18n (ru / kk)
├── entities/session/     # авторизация: auth store, user store, permissions
├── features/
│   ├── auth/             # useAuthService
│   └── crud/             # useCrud, useFilters, useSchemaForm
├── shared/
│   ├── api/              # axios инстанции (api, apiAuth)
│   ├── config/           # app, auth, api конфиги
│   ├── lib/              # утилиты: useApi, useLocale, useClickOutside и др.
│   ├── types/            # общие TypeScript типы
│   ├── ui/               # generic компоненты: StatCard, UserCard, Sticker и др.
│   └── assets/           # шрифты, иконки, стили
├── pages/
│   ├── NotFound.vue      # 404
│   └── ServiceUnavailable.vue # 503
├── bootstrap.ts          # фабрика bootstrap() — точка входа для проектов
└── main.ts               # standalone запуск для разработки core
packages/
└── bc-vue-ui/            # внутренняя UI-библиотека
```

---

## Стек

| Инструмент | Версия | Назначение |
|---|---|---|
| Vue | 3.5 | UI-фреймворк |
| TypeScript | 5.8 | типизация |
| Vite | 7 | сборка |
| Vue Router | 4.5 | маршрутизация |
| Pinia | 3 | состояние |
| vue-i18n | 11 | локализация (ru / kk) |
| axios | 1.11 | HTTP-клиент |
| @heroicons/vue | 2.2 | иконки |
| @bibizyanki/bc-vue-ui | local | внутренняя UI-библиотека |

---

## Подключение к проекту

### 1. Добавить как submodule

```bash
git submodule add git@github.com:chigan0/bc-igosha.git core-board
git submodule update --init
```

### 2. vite.config.ts проекта

```ts
import { fileURLToPath, URL } from 'node:url'
import { createCoreViteConfig } from './core-board/vite.config'

export default createCoreViteConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
```

`@core` алиас уже настроен внутри `createCoreViteConfig` и указывает на `core-board/src`.

### 3. tsconfig.app.json проекта

```json
{
  "extends": "@vue/tsconfig/tsconfig.dom.json",
  "include": ["env.d.ts", "src/**/*", "src/**/*.vue"],
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"],
      "@core/*": ["./core-board/src/*"],
      "@bibizyanki/bc-vue-ui": ["./core-board/packages/bc-vue-ui/index.ts"],
      "@bibizyanki/bc-vue-ui/*": ["./core-board/packages/bc-vue-ui/*"]
    }
  }
}
```

### 4. src/main.ts проекта

```ts
import { bootstrap } from '@core/bootstrap'
import routes from './app/router'

bootstrap({ routes, defaultRedirect: '/home' })
```

### 5. src/app/router/index.ts проекта

```ts
import type { RouteRecordRaw } from 'vue-router'
import HomeIndex from '@/pages/home/HomeIndex.vue'

const routes: RouteRecordRaw[] = [
  { path: '/home', component: HomeIndex },
  // ... свои маршруты
]

export default routes
```

### 6. .env проекта

Скопировать `.env.development` из `core-board/` и заполнить своими значениями:

```bash
cp core-board/.env.development .env.development
```

| Переменная | Описание |
|---|---|
| `VITE_API_BASE_URL` | URL основного backend API |
| `VITE_AUTH_BASE_URL` | URL сервиса аутентификации |
| `VITE_AUTH_LOGIN_URL` | Страница логина |
| `VITE_PROFILE_URL` | Страница профиля |
| `VITE_MEDIA_BASE_URL` | URL медиафайлов (опционально) |

---

## bootstrap() — API

```ts
bootstrap({
  routes: RouteRecordRaw[]     // маршруты проекта (обязательно)
  defaultRedirect?: string      // куда редиректить с / (default: '/')
  plugins?: Plugin[]            // дополнительные Vue плагины
})
```

`bootstrap` сам подключает: pinia, router, i18n, bc-vue-ui, директиву `v-can`.

---

## createCoreRouter() — API

Если нужен роутер отдельно (без bootstrap):

```ts
import { createCoreRouter } from '@core/app/router'

const router = createCoreRouter(projectRoutes, '/home')
```

Core добавляет автоматически:
- Auth guard (`beforeEach`) — редирект на логин если нет токена
- `/service-unavailable` — страница ошибки сервиса
- `/:pathMatch(.*)*` — 404

---

## Авторизация

SSO через внешний сервис на базе JWT.

**Поток:**
1. `router.beforeEach` вызывает `useAuthStore().initAuth()`
2. `initAuth` ищет токен: память → `localStorage` → пробует refresh через cookie
3. Нет токена — редирект на `VITE_AUTH_LOGIN_URL?next=...`
4. После логина токен сохраняется через `handleNewToken()`
5. Токен автообновляется за 10 секунд до истечения
6. Синхронизация между вкладками через `storage` event

**При 401:** axios перехватывает, ставит очередь, делает refresh, повторяет запросы.

```ts
// Использование в проекте
import { useAuthStore, useUserStore } from '@core/entities/session'

const authStore = useAuthStore()
const userStore = useUserStore()
```

---

## Права доступа

```ts
import { usePermissions } from '@core/entities/session'

const { can, canAny, canAll } = usePermissions()

can('counterparties:create')
canAny(['roles:edit', 'users:edit'])
canAll(['counterparties:edit', 'counterparties:delete'])
```

```html
<!-- В шаблоне -->
<bc-btn v-can="'counterparties:delete'">Удалить</bc-btn>
<bc-btn v-can.any="['roles:edit', 'users:edit']">...</bc-btn>
```

---

## useApi

```ts
import { useApi } from '@core/shared/lib/useEntityAction'
import { apiAuth } from '@core/entities/session'

const { execute, pending, isError } = useApi<ResponseType>()

const result = await execute(async () => {
  const { data } = await apiAuth.get('/my-endpoint/')
  return data
})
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

## Сайдбар

Настраивается в проекте через `src/shared/config/sidebar.config.ts`:

```ts
import type { SidebarSection } from '@core/shared'
import { HomeIcon } from '@heroicons/vue/24/outline'

export const sidebarConfig: SidebarSection[] = [
  {
    items: [
      { get title() { return 'Главная' }, icon: HomeIcon, to: '/home' },
    ],
  },
]
```

Подключается через `defaultLayout` из core — передаётся автоматически если лежит по пути `@/shared/config/sidebar.config.ts`.

---

## Обновление core в проекте

```bash
git submodule update --remote core-board
```

Если core поменял интерфейс — TypeScript сразу покажет ошибки где нужно обновить вызовы в проекте.

---

## Разработка самого core

```bash
cd core-board
npm install
npm run dev
```

`main.ts` запускает core без проектных маршрутов — для проверки авторизации, лейаута, shared компонентов.

```bash
npm run build       # сборка
npm run type-check  # проверка типов
```
