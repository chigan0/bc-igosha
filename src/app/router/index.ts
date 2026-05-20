import { createRouter as vueCreateRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import { defaultLayout } from '@core/app/layouts';
import { useAuthStore, toLogin } from '@core/entities/session';
import NotFound from '@core/pages/NotFound.vue';
import ServiceUnavailable from '@core/pages/ServiceUnavailable.vue';

export function createCoreRouter(projectRoutes: RouteRecordRaw[], defaultRedirect = '/') {
	const router = vueCreateRouter({
		history: createWebHistory(import.meta.env.BASE_URL),
		routes: [
			{
				path: '/',
				component: defaultLayout,
				meta: { requiresAuth: true },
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
		if (!to.matched.some(r => r.meta.requiresAuth)) return;

		const authStore = useAuthStore();

		if (authStore.isAuthenticated) return;

		await authStore.initAuth();

		if (!authStore.isAuthenticated) {
			toLogin(to.fullPath);
			return false;
		}
	});

	return router;
}
