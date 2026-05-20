import "@bibizyanki/bc-vue-ui/src/assets/css/reset.css";
import "@bibizyanki/bc-vue-ui/src/assets/css/bibizyanki_utils.css";
import "@/shared/assets/css/fonts.css";
import "@/shared/assets/css/style.css";
import "@/shared/assets/css/responsive.css";

import { createApp, type Plugin } from 'vue';
import { createPinia } from 'pinia';
import type { RouteRecordRaw } from 'vue-router';

import App from './App.vue';
import i18n from './app/i18n';
import { createCoreRouter } from './app/router';
import { initBcUi } from '@bibizyanki/bc-vue-ui';
import { vCan } from '@/entities/session';

interface BootstrapOptions {
	routes: RouteRecordRaw[]
	defaultRedirect?: string
	plugins?: Plugin[]
}

export function bootstrap(options: BootstrapOptions) {
	const app = createApp(App);
	const pinia = createPinia();
	const router = createCoreRouter(options.routes, options.defaultRedirect);

	app.use(pinia);
	app.use(router);
	app.use(i18n);
	initBcUi({ i18n });
	app.directive('can', vCan);

	options.plugins?.forEach(p => app.use(p));

	app.mount('#bc');
	return app;
}
