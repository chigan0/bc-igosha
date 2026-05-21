import "@bibizyanki/bc-vue-ui/src/assets/css/reset.css";
import "@bibizyanki/bc-vue-ui/src/assets/css/bibizyanki_utils.css";
import "@core/shared/assets/css/fonts.css";
import "@core/shared/assets/css/style.css";
import "@core/shared/assets/css/responsive.css";

import { createApp, type App as VueApp, type Plugin } from 'vue';
import { createPinia } from 'pinia';
import { type Router, type RouteRecordRaw } from 'vue-router';

import App from './App.vue';
import i18n from './app/i18n';
import { createCoreRouter } from './app/router';
import { initBcUi } from '@bibizyanki/bc-vue-ui';
import { vCan } from './entities/session';
import { APP, type AppConfig } from '@core/shared/config/app.config';
import { API_PATHS } from '@core/shared/config/api.config';
import { sidebarConfig } from '@core/shared/config/sidebar.config';
import type { SidebarSection } from '@core/shared/types/sidebar.type';

interface BootstrapOptions {
	routes: RouteRecordRaw[]
	defaultRedirect?: string
	plugins?: Plugin[]
	app: AppConfig
	apiPaths?: Record<string, string>
	sidebarSections: SidebarSection[]
	setupRouter?: (router: Router) => void
	setupApp?: (app: VueApp) => void
}

export function bootstrap(options: BootstrapOptions) {
	if (!options.app?.name || !options.app?.brand)
		throw new Error('[bootstrap] options.app (name, brand) is required');
	if (!options.sidebarSections)
		throw new Error('[bootstrap] options.sidebarSections is required');

	Object.assign(APP, options.app);
	if (options.apiPaths) Object.assign(API_PATHS, options.apiPaths);
	sidebarConfig.splice(0, sidebarConfig.length, ...options.sidebarSections);

	const app = createApp(App);
	const pinia = createPinia();
	const router = createCoreRouter(options.routes, options.defaultRedirect);

	app.use(pinia);
	app.use(router);
	app.use(i18n);
	initBcUi({ i18n });
	app.directive('can', vCan);

	options.plugins?.forEach(p => app.use(p));
	options.setupRouter?.(router);
	options.setupApp?.(app);

	app.mount('#bc');
	return app;
}
