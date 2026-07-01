import { createRouter as vueCreateRouter, createWebHistory, type RouteRecordRaw, type RouteLocationNormalized, type RouteLocationRaw } from 'vue-router';
import { defaultLayout } from '@core/app/layouts';
import { useAuthStore, toLogin, usePermissions, useUserStore } from '@core/entities/session';
import { APP } from '@core/shared/config';
import { until } from '@core/shared/lib/until';
import NotFound from '@core/pages/NotFound.vue';
import ServiceUnavailable from '@core/pages/ServiceUnavailable.vue';

export function createCoreRouter(
	projectRoutes: RouteRecordRaw[],
	defaultRedirect = '/',
	onUnauthenticated?: (to: RouteLocationNormalized) => RouteLocationRaw | false,
) {
	const router = vueCreateRouter({
		history: createWebHistory(import.meta.env.BASE_URL),
		routes: [
			{
				path: '/',
				component: defaultLayout,
				children: [
					{ path: '', redirect: defaultRedirect },
					...projectRoutes,
				],
			},
			{
				path: '/service-unavailable',
				name: 'ServiceUnavailable',
				component: ServiceUnavailable,
			},
			{
				path: '/:pathMatch(.*)*',
				name: 'NotFound',
				component: NotFound,
			},
		],
		scrollBehavior() {
			return { left: 0, top: 0, behavior: 'smooth' };
		},
	});

	router.beforeEach(async (to) => {
		const isLayoutRoute = to.matched.some(r => r.components?.default === defaultLayout);
		if (!isLayoutRoute) return;
		if (to.meta.requiresAuth === false) return;

		const authStore = useAuthStore();

		if (!authStore.isAuthenticated) {
			await authStore.initAuth();
		}

		if (!authStore.isAuthenticated) {
			if (onUnauthenticated) return onUnauthenticated(to);
			toLogin(to.fullPath);
			return false;
		}

		await until(() => !useUserStore().pending);

		const { permissions } = to.meta;

		if (permissions) {
			const { can, canAny } = usePermissions();
			const allowed = Array.isArray(permissions)
				? canAny(...permissions)
				: can(permissions);

			if (!allowed) return { name: 'NotFound' };
		}
	});

	router.afterEach((to) => {
		document.title = to.meta.title ? `${to.meta.title} | ${APP.name}` : APP.name;
	});

	return router;
}
