import { ref, type Ref } from "vue";
import { useBcAlert } from "@bibizyanki/bc-vue-ui";
import { usePermissions } from "./usePermissions";
import { useUserStore } from "../model/user.store";
import { until } from "@core/shared/lib/until";
import { _groupIncrement, _groupDecrement } from "./requestGroup";

export interface RequestError {
	status: number | null;
	message: string;
	raw: unknown;
}

export interface RequestOptions {
	permission?: string | string[];
	onError?: (error: RequestError) => void;
	group?: string;
	/** Пропустить ожидание userStore.pending — для анонимных запросов (например,
	 *  QR-флоу по code), где профиль пользователя никогда не грузится и pending
	 *  висит в true навсегда, блокируя запрос без единой ошибки. */
	skipAuth?: boolean;
}

export function useRequest() {
	const userStore = useUserStore();
	const { can, canAll } = usePermissions();
	const { error: alertError } = useBcAlert();

	const error = ref<string | null>(null);
	const errorStatus = ref<number | null>(null);

	const clearError = () => {
		error.value = null;
		errorStatus.value = null;
	};

	const handleError = (err: any, onError?: (error: RequestError) => void): RequestError => {
		const reqError: RequestError = {
			status: err.response?.status ?? null,
			message: err.response?.data?.detail ?? err.message ?? 'Неизвестная ошибка',
			raw: err,
		};

		error.value = reqError.message;
		errorStatus.value = reqError.status;

		alertError(reqError.message);

		if (onError) onError(reqError);

		return reqError;
	};

	const checkPermission = (permission?: string | string[]): boolean => {
		if (!permission || (Array.isArray(permission) && !permission.length)) return true;
		if (Array.isArray(permission)) return canAll(...permission);
		return can(permission);
	};

	const request = async <R>(
		pendingRef: Ref<boolean>,
		fn: () => Promise<R>,
		fallback: R,
		options?: RequestOptions,
	): Promise<R> => {
		if (!options?.skipAuth) await until(() => !userStore.pending);
		if (!checkPermission(options?.permission)) return fallback;

		pendingRef.value = true;
		clearError();
		if (options?.group) _groupIncrement(options.group);

		try {
			return await fn();
		}
		catch (err: any) {
			handleError(err, options?.onError);
			return fallback;
		}
		finally {
			pendingRef.value = false;
			if (options?.group) _groupDecrement(options.group);
		}
	};

	return {
		error,
		errorStatus,
		clearError,
		request,
		checkPermission,
	};
}
