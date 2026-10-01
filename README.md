# bc-igosha — Core Dashboard

Базовый каркас дашборда: авторизация, лейаут с сайдбаром (+ опциональный второй рельс
навигации), роутинг с guard'ом на права, CRUD-хелперы, shared UI-компоненты и
подключение UI-кита `@bibizyanki/bc-vue-ui`. Хостовый проект подключает `bc-igosha`
как обычную npm-зависимость (`file:`) и вызывает один `bootstrap()`.

---

## Связь с bc-vue-ui

`packages/bc-vue-ui` — **отдельный git-репозиторий** ([chigan0/bc-vue-ui](https://github.com/chigan0/bc-vue-ui)),
физически лежащий внутри `bc-igosha` по тому же пути. Это не git submodule (`.gitmodules`
нет) и не часть истории `bc-igosha` — `.gitignore` в корне явно исключает
`/packages/bc-vue-ui/`, так что git самого `bc-igosha` эту папку не видит вообще.
Коммитится и пушится bc-vue-ui из своей же директории, независимо:

```bash
cd packages/bc-vue-ui
git add . && git commit -m "..." && git push
```

Для самого `bc-igosha` это просто обычная npm-зависимость:

```json
// package.json (bc-igosha)
"dependencies": {
  "@bibizyanki/bc-vue-ui": "file:./packages/bc-vue-ui"
}
```

`bc-vue-ui` потребляется как исходник (`.ts`/`.vue`, без сборки), поэтому вместе с
зависимостью используется его собственный Vite-плагин `@bibizyanki/bc-vue-ui/vite`
(дедуп общих пиров — vue/vue-i18n/heroicons, исключение из `optimizeDeps`, чтобы Vite
не пытался пребандлить `.vue`-файлы внутри зависимости). См. `bc-vue-ui/README.md` и
`bc-vue-ui/CLAUDE.md` — полный каталог компонентов, пропов и CSS-токенов документирован
там, здесь не дублируется.

---

## Что внутри

```
src/
├── app/
│   ├── layouts/default/          # дефолтный лейаут
│   │   ├── index.vue                 # сайдбар + secondary-nav + main + footer
│   │   └── components/
│   │       ├── SidebarNav.vue        # пункты sidebarConfig, права через v-can
│   │       ├── SidebarSectionItem.vue
│   │       ├── SidebarUser.vue
│   │       └── SecondarySidebar.vue  # второй рельс — route.meta.secondarySidebar
│   ├── router/                   # createCoreRouter() — фабрика роутера с auth guard
│   └── i18n/                     # vue-i18n (ru / kk)
├── entities/session/              # авторизация: auth store, user store, permissions
│   └── lib/
│       ├── useRequest.ts             # базовый хелпер для HTTP-запросов с pending/error
│       └── requestGroup.ts           # группировка pending-состояний нескольких запросов
├── features/
│   ├── auth/                     # useAuthService
│   └── crud/                     # useCrud, useFilters, useSchemaForm, useTableLoader
├── shared/
│   ├── config/                   # app, auth, api, sidebar конфиги (мутируются через bootstrap)
│   ├── lib/                      # useSecondaryTab, useSectionAnchor, useClickOutside, маски и т.п.
│   ├── types/                    # TypeScript типы + расширение RouteMeta
│   ├── ui/                       # shared компоненты (см. таблицу ниже) + реэкспорт bc-vue-ui
│   └── assets/                   # шрифты, стили
├── widgets/                       # EntityBlock, EntityModal, EntityPreload — типовые виджеты сущности
├── pages/
│   ├── NotFound.vue
│   └── ServiceUnavailable.vue
└── bootstrap.ts                   # точка входа

aliases.ts                         # экспортирует { '@core': <абсолютный путь до src> }
config/
├── vite-plugin.ts                 # bcIgosha() — интеграционный Vite-плагин для хоста
└── vite-plugin-preloader.ts       # bcPreloader() — сплэш-прелоадер (текст из APP.preloaderText)
packages/bc-vue-ui/                # UI-библиотека, отдельный репозиторий (см. выше)
playground/                        # локальный dev-стенд самого bc-igosha (не часть паблик API)
tests/                             # vitest
```

---

## Разработка самого bc-igosha (playground)

У `bc-igosha` есть собственный dev-стенд в `playground/` — Vite `root`, минимальный
`bootstrap()` без реального бэкенда (`requiresAuth: false` на демо-роутах). Используется
для локальной разработки и как каталог UI Kit (`/ui` — витрина всех shared- и
bc-vue-ui-компонентов, `playground/pages/UiKit.vue` + `playground/demos/*.vue`).

```bash
npm install        # поднимет и file:-зависимость bc-vue-ui
npm run dev         # playground на Vite
npm run build        # vite build (playground)
npm run test          # vitest, watch
npm run test:run       # vitest, один прогон (используется в CI)
```

Конфиги (`vite.config.ts`, `vitest.config.ts`, `tsconfig.json`) уже настроены с обоими
интеграционными плагинами (`bcIgosha()` + `@bibizyanki/bc-vue-ui/vite`'s `bcVueUi()`) —
если что-то не резолвится в IDE/сборке, смотреть в первую очередь туда, а не в
`aliases.ts` (там теперь только `@core`, `@bibizyanki/bc-vue-ui` резолвится как обычный
npm-пакет).

---

## Подключение к проекту (хост)

### 1. Зависимости

`bc-igosha` — не публикуемый пакет, подключается как `file:`-зависимость (сам содержит
`@bibizyanki/bc-vue-ui` как свою `file:`-зависимость — npm/pnpm workspaces протянут её
транзитивно при `npm install` в корне хоста):

```json
// package.json (хост)
{
  "dependencies": {
    "bc-igosha": "file:./bc-igosha"
  }
}
```

```bash
npm install
```

### 2. vite.config.ts

`bc-igosha` и `bc-vue-ui` потребляются как исходники — каждый несёт свой Vite-плагин,
который берёт на себя дедуп общих пиров (один Vue/vue-i18n/heroicons на всех) и
исключение из `optimizeDeps` (иначе Vite пытается пребандлить `.vue`-файлы зависимости
и ломается):

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { bcIgosha } from 'bc-igosha/vite'
import { bcVueUi } from '@bibizyanki/bc-vue-ui/vite'
import { aliases } from 'bc-igosha/aliases'

export default defineConfig({
  plugins: [vue(), bcIgosha(), bcVueUi()],
  resolve: { alias: aliases },
})
```

`aliases` задаёт только `@core` → `bc-igosha/src` (сам `@bibizyanki/bc-vue-ui` больше не
алиас — резолвится нодовским module resolution как обычная зависимость).

Под SSR (Nuxt / vite-ssr) передать `{ ssr: true }` в оба плагина — иначе сборка попытается
externalize исходники пакетов.

### 3. tsconfig — paths

`@bibizyanki/bc-vue-ui` резолвится TS-компилятором сам (это настоящий пакет в
`node_modules` с `main`/`types` в `package.json`), руками прописывать не нужно.
Нужен только `@core/*`:

```json
{
  "compilerOptions": {
    "paths": {
      "@core/*": ["./bc-igosha/src/*"]
    }
  },
  "include": [
    "src/**/*",
    "bc-igosha/src/**/*"
  ]
}
```

### 4. .env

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

### 5. src/main.ts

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

### 6. src/app/router/index.ts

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
    name: string                     // название — отображается в сайдбаре, логине, сплэше
    brand: string                    // идентификатор бренда
    description?: string             // подзаголовок под названием в LogoBlock
    copyright?: string                // текст в футере
    preloaderText?: string            // текст BcSplash/bcPreloader (по умолчанию — app.name)
  }
  sidebarSections: SidebarSection[]  // пункты сайдбара (обязательно)
  defaultRedirect?: string           // куда редиректить с '/' (default: '/')
  apiPaths?: Record<string, string>  // расширение API_PATHS (опционально)
  plugins?: Plugin[]                 // дополнительные Vue плагины (опционально)
  onUnauthenticated?: (to) => RouteLocationRaw | false  // переопределить редирект неавторизованных
  setupRouter?: (router: Router) => void  // доп. router.addRoute() — ДО app.use(router)!
  setupApp?: (app: App) => void           // доп. app.use()/app.provide() перед mount
})
```

Если `app.name`/`app.brand` или `sidebarSections` не переданы — выбросит ошибку до
маунта приложения.

`bootstrap` — `async` (ждёт `initBcUi()`, которая динамически догружает CSS кита) и
последовательно: создаёт `App`, `Pinia`, роутер (`createCoreRouter`), вызывает
`setupRouter` **до** `app.use(router)` (Vue Router резолвит начальный URL синхронно
внутри `install()` — более поздний `addRoute()` не успеет и начальная навигация
провалится в `NotFound`), подключает `pinia`/`router`/`i18n`, инициализирует
`bc-vue-ui`, регистрирует директивы `v-can`/`v-cant`, накатывает `plugins`/`setupApp`,
монтирует в `#bc`.

---

## Доступ к конфигу из любого места

После вызова `bootstrap()` конфиги доступны через прямой импорт (мутируются один раз
внутри `bootstrap`, читаются где угодно как обычные объекты):

```ts
import { APP } from '@core/shared/config'        // APP.name, APP.brand, APP.description, ...
import { API_PATHS } from '@core/shared/config'   // API_PATHS.ping, API_PATHS.me + свои
import { sidebarConfig, SIDEBAR } from '@core/shared/config'
```

---

## Роутинг: второй рельс навигации (secondarySidebar)

Опциональная доп. секция слева от контента, per-route через `route.meta.secondarySidebar`:

```ts
{
  path: '/ui', component: UiKit,
  meta: {
    secondarySidebar: {
      title: 'Разделы',
      items: [
        { label: 'Кнопки', to: '/ui/buttons' },        // режим "роутер" — обычный переход
        { label: 'Табы', key: 'tabs' },                 // режим "триггер" — без навигации
      ],
    },
  },
}
```

Пункт — либо `to` (обычная ссылка, `<router-link>`), либо `key` (без навигации: клик
пишет в синглтон `useSecondaryTab().activeTab`, а страница сама решает, что с этим
делать — например, доскроллить до секции). Ровно одно из двух, не оба сразу.

```ts
import { useSecondaryTab, useSectionAnchor } from '@core/shared'

const { activeTab, tabTick, setTabSilent } = useSecondaryTab()
const { goTo } = useSectionAnchor()   // goTo(id) — плавный скролл + #hash в URL

watch(tabTick, () => { if (activeTab.value) goTo(activeTab.value) })
```

`PageFrame` (см. ниже) уже эмитит `secondary-tab-change` сам — страницам необязательно
дёргать `useSecondaryTab()` напрямую, если хватает эмита.

---

## Авторизация

SSO через внешний сервис на базе JWT.

**Поток:**
1. `router.beforeEach` → `useAuthStore().initAuth()`
2. `initAuth` ищет токен: память → `localStorage` → refresh через cookie
3. Нет токена → редирект на `VITE_AUTH_LOGIN_URL?next=...` (или `onUnauthenticated` из `bootstrap`)
4. Токен автообновляется за ~10 секунд до истечения
5. Синхронизация между вкладками через `storage` event

При 401: `apiAuth` (axios-инстанс) перехватывает, ставит очередь параллельных запросов,
делает один refresh, повторяет запросы.

```ts
import { useAuthStore, useUserStore, apiAuth, CurrentUserAvatar } from '@core/entities/session'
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
<bc-btn v-cant="'counterparties:delete'">...</bc-btn>  <!-- инверсия -->
```

`route.meta.permissions` (строка или массив через `canAny`) — неавторизованных redirect
на логин, авторизованных-но-без-прав — на `NotFound` (не 403, специально не палит факт
существования роута).

---

## Shared UI компоненты

Импортируются из `@core/shared/ui` (этот же барель реэкспортирует **весь**
`@bibizyanki/bc-vue-ui` — `import { BcBtn, BackButton } from '@core/shared/ui'` работает
для обоих сразу).

| Компонент | Описание |
|---|---|
| `PageFrame` | Каркас страницы: sticky-хедер (breadcrumbs по умолчанию, свой `#header`), скроллируемое тело (`.page-frame__body`), эмитит `secondary-tab-change` |
| `Breadcrumbs` (`MainBreadcrumbs.vue`) | Заголовок + хлебная крошка; без пропов сама берёт title/иконку из `sidebarConfig` по текущему роуту, пропы (`title`/`location`/`icon`/`description`) переопределяют. Скелетоны на `titlePending`/`singleTitlePending` |
| `BackButton` | Кнопка «Назад» с кастомным лейблом (`label`, по умолчанию `'Назад'`) |
| `InfoTooltip` | Иконка-вопрос с `BcTooltip` из bc-vue-ui (`text`) |
| `ConfirmDelModal` | Модалка подтверждения удаления (`Modal` из bc-vue-ui). `ref` + `confirmDel({ title?, callback, args?, autoClose? })` |
| `BcCard` | Простая карточка-обёртка (паддинг/бордер/радиус через `--bc-card-*`) |
| `LinkCard` | Карточка-ссылка: `icon`, `title`, `label` + переход (`to` — внутренний путь через `router-link`, внешний `http(s)://` через `<a target=_blank>`, без `to` — кнопка с `@click`) |
| `StatCard` | Карточка метрики: `value`, `label`, `icon`, `color` |
| `Sticker` | Бейдж-плашка, `theme: 'neutral'\|'info'\|'success'\|'warning'\|'danger'\|'pending'` (`StickerTheme`) |
| `StatusDot` | Точка-индикатор статуса + подпись (`status: boolean`, `tPlaceholder`/`fPlaceholder`, слот `{ status, placeholder }`) |
| `EmptyState` | Компактное пустое состояние (иконка-слот + `title`/`subtitle`) — легче `BcEmptyPlaceholder` из кита, без большой иллюстрации |
| `LogoBlock` | Лого + название/описание из `APP`, `logoBoxSize`/`logoTitleSize: EElemSize` |
| `UserAvatar` / `UserCard` | Аватар по инициалам (`firstName`/`lastName`) или `src` (через `BcImg`); `UserCard` — аватар + слоты `default`/`sub` рядом |
| `TheToTopButton` | Плавающая кнопка «наверх» с прогресс-кольцом (`isVisible`, `scrollPercent`, эмит `scrollToTop`) — уже подключена в дефолтном лейауте |
| `BcSplash` | Полноэкранный сплэш-заставка с именем приложения (`APP.preloaderText`/`APP.name`), сама себя прячет по анимации или через `visible` |
| `DangerBtn` / `DangerIconBtn` | `BcBtn`/`BcIconBtn` из кита с уже навешенным `.btn-danger` |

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
| `skipAuth` | `boolean` | Пропустить ожидание загрузки профиля пользователя — для анонимных эндпоинтов |
| `group` | `string` | Группа для `useRequestGroup` |
| `onError` | `(error) => void` | Хук при ошибке |
| `methods` | `Partial<Record<CrudMethod, MethodConfig>>` | Переопределить путь или права для конкретного метода |
| `resolveRefs` | `RefConfig \| RefConfig[]` | Резолвит ссылочные поля (uuid → сущность) через `useResolveRefs` во всех методах, возвращающих `T`/`TList` — см. ниже |

**Пятый generic — `TDetail`:**

```ts
useCrud<T, TList = T, TCreate = Record<string, unknown>, TUpdate = Partial<TCreate>, TDetail extends T = T>(options)
```

По умолчанию `fetchOne` возвращает тот же тип `T`, что `fetchAll`/`create`/`update`. Если
бэк на `GET .../{uuid}/` отдаёт более богатый объект (например, вложенные связи, которых
нет в списке), передать явный `TDetail` — `fetchOne` typed-safe вернёт именно его, без
`as`/`as unknown as X` на стороне вызывающего кода:

```ts
const { fetchOne } = useCrud<RolePublic, RolePublic, RoleCreate, RoleUpdate, RolePublicWithTenant>({
  apiPath: 'roles/',
  entity: 'roles',
})

const role = await fetchOne(uuid)  // RolePublicWithTenant | null
```

Единственный каст `T -> TDetail` живёт внутри самого `useCrud` (в `fetchOne`) — рантайм не
может доказать компилятору, что ручка реально прислала доп. поля, это знание из
документации ручки, а не из кода. Он не размножается по каждой сущности/странице.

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

## useResolveRefs

Генерик-резолвер ссылочных полей: по id (или массиву id) в записи дотягивает полную
сущность с отдельного эндпоинта. Дедуплицирует id по всем записям сразу (одинаковая
ссылка не улетает на бэк повторно), бьёт запросы на батчи (`concurrency`, по умолчанию
10), проверяет право перед запросом (нет права — fallback всем затронутым записям без
единого запроса в сеть) и настраиваемо обрабатывает ошибки отдельных id.

```ts
import { useResolveRefs } from '@core/features/crud'

const { resolve } = useResolveRefs()

const roles = await resolve(rawRoles, {
  field: 'tenantUuid',      // поле-ссылка в записи
  target: 'tenant',         // куда положить резолвнутый объект
  source: 'tenants/',       // запрос идёт `${source}${id}/`
  permission: 'tenant:read', // нет права — сразу fallback, без запроса
})
// roles: (RawRole & { tenant: unknown | null })[]
```

С явными дженериками `resolve<T, R>(data, config)` типизируется сильно — результат
`T & Record<K, R | null>`, где `K` выводится из `config.target`:

```ts
const roles = await resolve<RawRole, TenantPublic, 'tenant'>(rawRoles, { ... })
// roles: (RawRole & { tenant: TenantPublic | null })[]
```

Массив конфигов (`RefConfig[]`) резолвит несколько ссылочных полей параллельно — в этом
случае типизация слабее (результат `T` как есть), несколько разных `R` компактно не
выразить.

**`RefConfig`:**

| Поле | Тип | Описание |
|---|---|---|
| `field` | `string` | Поле-ссылка в записи (id или массив id) |
| `target` | `string` | Куда положить резолвнутые данные |
| `source` | `string` | Базовый путь, запрос — `${source}${id}/` |
| `permission?` | `string \| string[]` | Право(а) для резолва; нет права → fallback всем записям без запроса |
| `onError?` | `'throw' \| 'default'` | `'default'` (по умолчанию) — fallback только для затронутой записи; `'throw'` роняет весь `resolve()` |
| `fallback?` | `unknown` | Значение `target`, когда нет ссылки / нет прав / ошибка при `onError: 'default'`. По умолчанию `null` |
| `concurrency?` | `number` | Максимум параллельных запросов на уникальные id этого конфига. По умолчанию `10` |

В `useCrud` подключается через опцию `resolveRefs` (см. выше) — применяется ко всем
методам, возвращающим `T`/`TList` (`fetchAll`, `fetchOne`, `create`, `update`). `source`
— это сырой REST-путь (`apiAuth.get`), в обход `useXCrud()` целевой сущности: резолв не
уважает `mapItem`/доп. permission-логику самого составного composable'а той сущности,
только указанный в конфиге `permission`.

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

## useTableLoader

Адаптер между `BcTable` из bc-vue-ui (ждёт `(page, filters) => Promise<LoadResult>`) и
`useCrud`/`useRequest` (`fetchAll`/`error`/`pagination`) — не пишется руками на каждую
таблицу, отличается только маппинг API-ответа в строку.

```ts
import { useCrud } from '@core/features/crud'
import { useTableLoader } from '@core/features/crud'

const { fetchAll, error, pagination } = useCrud<ApiItem>({ apiPath: 'items/', entity: 'items' })
const loader = useTableLoader(fetchAll, error, pagination, mapItemToRow)
```

```vue
<BcTable :schema="schema" :loader="loader" />
```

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

## Виджеты (widgets/)

Типовые составные блоки для показа/редактирования одной сущности — `EntityBlock`,
`EntityModal`, `EntityPreload` (`import { EntityBlock } from '@core/widgets'`). Обычно
собираются поверх `useCrud`/`useSchemaForm` для конкретной страницы сущности.

---

## Тесты

```bash
npm run test        # vitest, watch
npm run test:run     # один прогон (CI)
```

`vitest.config.ts` использует те же два интеграционных Vite-плагина, что и `vite.config.ts`
(`bcIgosha()` + `@bibizyanki/bc-vue-ui/vite`) — без них резолв `@core`/`@bibizyanki/bc-vue-ui`
в тестах не заработает.

---

## Обновление core в родителе

```bash
npm update bc-igosha
```

(или `npm install` заново, если версия `file:`-зависимости не поменялась, но код внутри
обновился — npm с `file:`-протоколом не всегда перечитывает содержимое сам, при
сомнении — `npm install --force` либо удалить `node_modules/bc-igosha` руками).

TypeScript сразу покажет ошибки, если core поменял интерфейс.
