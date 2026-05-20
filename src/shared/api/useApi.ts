import { ref, type Ref } from 'vue';

interface UseApiResult<T> {
	pending: Ref<boolean>;
	isError: Ref<boolean>;
	isServerError: Ref<boolean>; // Новый флаг
	error: Ref<any>;
	response: Ref<T | null>;
	execute: (...args: any[]) => Promise<T | null>;
	reset: () => void;
}

export function useApi<T = any>(defaultPending: boolean = true): UseApiResult<T> {
	const pending = ref<boolean>(defaultPending);
	const isError = ref<boolean>(false);
	const isServerError = ref<boolean>(false); // Новый флаг
	const error = ref<any>(null);
	const response = ref<T | null>(null) as Ref<T | null>;

	const execute = async (
		callback: (...args: any[]) => Promise<T>,
		...args: any[]
	): Promise<T | null> => {
		pending.value = true;
		isError.value = false;
		isServerError.value = false;
		error.value = null;

		try {
			const res = await callback(...args);
			response.value = res;
			return res;
		} 
		
		catch (err: any) {
			isError.value = true;
			isServerError.value = false;

			// Определяем текст ошибки
			let errorMessage = "Неизвестная ошибка";

			if (err.response) {
				// Ошибка от сервера
				if (typeof err.response.data === "string") {
					errorMessage = err.response.data;
				} else if (err.response.data?.detail) {
					errorMessage = err.response.data.detail;
				} else if (err.response.data?.message) {
					errorMessage = err.response.data.message;
				}
			} else if (err.message) {
				// Ошибка сети или клиентская
				errorMessage = err.message;
			}

			error.value = errorMessage;

			// Если ошибка с кодом 5xx или нет ответа от сервера
			if (!err.response || (err.response?.status >= 500 && err.response?.status < 600)) {
				isServerError.value = true;
			}

			return null;
		}
		
		finally {
			pending.value = false;
		}
	};

	const reset = () => {
		pending.value = false;
		isError.value = false;
		isServerError.value = false;
		error.value = null;
		response.value = null;
	};

	return {
		pending,
		isError,
		isServerError,
		error,
		response,
		execute,
		reset
	};
}
