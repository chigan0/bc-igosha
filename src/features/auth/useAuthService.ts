import { useAuthStore } from '@core/entities/session';
import { useUserStore } from '@core/entities/session';

export function useAuthService() {
	const authStore = useAuthStore();
	const userStore = useUserStore();

	const performLogout = async () => {
		await authStore.logout();
		userStore.clearUser();
	};

	return { performLogout };
}
