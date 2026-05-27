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
│   └── lib/
│       ├── useRequest.ts     # базовый хелпер для HTTP-запросов с pending/error
│       └── requestGroup.ts   # группировка pending-состояний нескольких запросов
├── features/
│   ├── auth/             # useAuthService
│   └── crud/             # useCrud, useFilters, useSchemaForm
├── shared/
│   ├── config/           # app, auth, api, sidebar конфиги (мутируются через bootstrap)
│   ├── lib/              # утилиты
│   ├── types/            # TypeScript типы
│   ├── ui/               # shared компоненты
│   │   ├── BackButton.vue    # кнопка «Назад» с кастомным лейблом
│   │   ├── InfoTooltip.vue   # иконка-вопрос с BcTooltip
│   │   └── index.ts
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
git submodule add git@github.com:chigan0/bc-igosha.git bc-igosha
git submodule update --init --recursive
```

`--recursive` подтянет `bc-vue-ui` внутри bc-igosha.

### 2. package.json — workspaces

Добавить в корневой `package.json`:

```json
{
  "workspaces": ["bc-igosha"]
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
import { aliases } from './bc-igosha/aliases'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: aliases,
  },
})
```

`aliases` из bc-igosha задаёт `@core` → `bc-igosha/src` и `@bibizyanki/bc-vue-ui` → `bc-igosha/packages/bc-vue-ui`.

### 4. tsconfig.app.json

```json
{
  "extends": "@vue/tsconfig/tsconfig.dom.json",
  "include": [
    "env.d.ts",
    "src/**/*",
    "src/**/*.vue",
    "bc-igosha/src/**/*",
    "bc-igosha/src/**/*.vue",
    "bc-igosha/packages/bc-vue-ui/**/*",
    "bc-igosha/packages/bc-vue-ui/**/*.vue"
  ],
  "compilerOptions": {
    "paths": {
      "@core/*": ["./bc-igosha/src/*"],
      "@bibizyanki/bc-vue-ui": ["./bc-igosha/packages/bc-vue-ui/index.ts"],
      "@bibizyanki/bc-vue-ui/*": ["./bc-igosha/packages/bc-vue-ui/*"]
    }
  }
}
```

### 5. .env

Скопировать `bc-igosha/env.example` в `.env.development`:

```bash
cp bc-igosha/env.example .env.development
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
  routes: RouteRecordRaw[]           // маршруты проекта (обязательно)
  app: {                             // конфиг приложения (обязательно)
    name: string                     // название — отображается в сайдбаре, логине
    brand: string                    // идентификатор бренда
  }
  sidebarSections: SidebarSection[]  // пункты сайдбара (обязательно)
  defaultRedirect?: string           // куда редиректить с '/' (default: '/')
  apiPaths?: Record<string, string>  // расширение API_PATHS (опционально)
  plugins?: Plugin[]                 // дополнительные Vue плагины (опционально)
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

## Shared UI компоненты

Импортируются из `@core/shared/ui`.

### `BackButton`

Кнопка возврата назад. Лейбл по умолчанию — «Назад».

```vue
<BackButton @click="router.back()" />
<BackButton label="К списку" @click="router.push('/list')" />
```

| Проп | Тип | Описание |
|------|-----|----------|
| `label` | `string` | Текст кнопки (по умолчанию `'Назад'`) |

**Событие:** `click`

---

### `InfoTooltip`

Иконка информации с tooltip-подсказкой. Использует `BcTooltip` из bc-vue-ui.

```vue
<InfoTooltip text="Укажите БИН организации без пробелов" />
```

| Проп | Тип | Описание |
|------|-----|----------|
| `text` | `string` | Текст всплывающей подсказки |

---

## useCrud

Универсальный composable для CRUD-операций. Управляет состоянием, правами доступа и pending-флагами для каждого метода отдельно.

```ts
import { useCrud } from '@core/features/crud'

const {
  rows, pagination,
  fetchPending, createPending, updatePending, removePending, pending,
  fetchAll, fetchOne, create, update, remove,
  canFetchAll, canCreate, canUpdate, canRemove, canDo,
  error, errorStatus, clearError,
} = useCrud<MyEntity>({
  apiPath: 'my-entities/',
  entity: 'my_entities',    // префикс прав: my_entities:view_all, my_entities:create, ...
  mapItem: mapMyEntity,
  group: 'my-page',         // для useRequestGroup (общий pending нескольких запросов)
})

await fetchAll({ status: 'active' })    // GET apiPath?status=active
await fetchOne(uuid)                    // GET apiPath{uuid}/
await create({ name: 'Новый' })        // POST apiPath
await update(uuid, { name: 'Изм.' })   // PATCH apiPath{uuid}/
await remove(uuid)                      // DELETE apiPath{uuid}/
```

**Опции:**

| Поле | Тип | Описание |
|------|-----|----------|
| `apiPath` | `string` | Базовый путь API |
| `entity` | `string` | Идентификатор прав (`entity:view_all`, `entity:create`, ...) |
| `mapItem` | `(raw) => T` | Маппер ответа сервера |
| `skipPermissions` | `boolean` | Не проверять права доступа |
| `group` | `string` | Группа для `useRequestGroup` |
| `onError` | `(error) => void` | Хук при ошибке |
| `methods` | `Partial<Record<CrudMethod, MethodConfig>>` | Переопределить путь или права для конкретного метода |

**Кастомный путь для отдельного метода:**

```ts
useCrud<T>({
  apiPath: 'items/',
  entity: 'items',
  methods: {
    [CrudMethod.FetchAll]: { path: 'items/flat-list/' },          // другой путь только для fetchAll
    [CrudMethod.Create]:   { permissions: ['admin:manage'] },     // кастомные права
  },
})
```

**`pagination`** — заполняется из `data.meta` ответа сервера:

```ts
pagination.value // { totalItems, totalPages, currentPage } | null
```

---

## useSchemaForm

Загружает схему формы из Django REST Framework через `OPTIONS` запрос и строит список полей для `BcFormCreate`.

```ts
import { useSchemaForm } from '@core/features/crud'

const { fields, pending, load } = useSchemaForm(
  'counteragents/',  // apiPath — будет вызван OPTIONS
  'POST',            // метод схемы (POST | PUT | PATCH)
  { group: 'my-page' }  // опционально, для useRequestGroup
)

onMounted(load)
```

```vue
<BcFormCreate v-model="form" :schema="fields" :pending="pending" @submit="submit" />
```

Поля с `source` в схеме загружаются автоматически через отдельные GET-запросы.

---

## useRequestGroup

Позволяет объединить pending-состояния нескольких независимых запросов в один флаг. Полезно для глобального скелетона страницы.

```ts
import { useRequestGroup, defineRequestGroups } from '@core/entities/session'

// Определить константы групп (опционально, для автодополнения)
const GROUPS = defineRequestGroups({
  main: 'my-page',
})

// В компоненте
const { isPending } = useRequestGroup(GROUPS.main)

// isPending.value === true пока хотя бы один запрос с group: 'my-page' активен
```

Передать группу в `useCrud` или `useSchemaForm`:

```ts
useCrud({ apiPath: '...', entity: '...', group: GROUPS.main })
useSchemaForm('...', 'POST', { group: GROUPS.main })
```

---

## Обновление core

```bash
git submodule update --remote bc-igosha
```

TypeScript сразу покажет ошибки если core поменял интерфейс.
