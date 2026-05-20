import { useAuthStore } from '@/entities/session';
import { useUserStore } from '@/entities/session';

export function useAuthService() {
	const authStore = useAuthStore();
	const userStore = useUserStore();

	const performLogout = async () => {
		await authStore.logout();
		userStore.clearUser();
	};

	return { performLogout };
}
