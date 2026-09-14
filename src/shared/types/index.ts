import 'vue-router'
import type { SecondarySidebarConfig } from './sidebar.type'

declare module 'vue-router' {
	interface RouteMeta {
		requiresAuth?: boolean
		noPadding?: boolean
		/** Права доступа. string → can(), string[] → canAny() */
		permissions?: string | string[]
		/** Заголовок вкладки браузера */
		title?: string
		/** Сохранять состояние компонента при навигации */
		keepAlive?: boolean
		/** Скрыть сайдбар */
		noSidebar?: boolean
		/** Скрыть breadcrumbs */
		noBreadcrumb?: boolean
		/** Скрыть мобильный bottom-bar в футере (меню/лого/аватар) — сам footer с копирайтом остаётся */
		noFooter?: boolean
		/** Доп. секция навигации слева от контента (второй рельс после сайдбара) */
		secondarySidebar?: SecondarySidebarConfig
	}
}

export * from "./common.type";
export * from "./sidebar.type";
export * from "./filters.type";
