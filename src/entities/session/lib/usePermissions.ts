import { computed } from 'vue';
import { useUserStore } from '../model/user.store';

export function usePermissions() {
	const user = useUserStore();

	const isSuperUser = computed(() => user.isSuperuser);

	const can = (permission: string): boolean => {
		if (user.isSuperuser) return true;
		return user.permissions.includes(permission);
	};

	const canAny = (...permissions: string[]): boolean => {
		if (user.isSuperuser) return true;
		return permissions.some(p => user.permissions.includes(p));
	};

	const canAll = (...permissions: string[]): boolean => {
		if (user.isSuperuser) return true;
		return permissions.every(p => user.permissions.includes(p));
	};

	return { can, canAny, canAll, isSuperUser };
}
