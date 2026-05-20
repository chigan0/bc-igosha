import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { useAuthStore } from '../model/auth.store';

const apiAuth = axios.create({
	baseURL: import.meta.env.VITE_API_BASE_URL,
	withCredentials: true,
	headers: {
		'Content-Type': 'application/json'
	}
});

// ==============================
// Request: подставляем токен
// ==============================

apiAuth.interceptors.request.use((config) => {
	const authStore = useAuthStore();

	if (authStore.accessToken) {
		config.headers.Authorization = `Bearer ${authStore.accessToken}`;
	}

	return config;
});

// ==============================
// Response: 401 → refresh → retry
// ==============================

let isRefreshing = false;
let pendingQueue: { resolve: (token: string) => void; reject: (err: unknown) => void }[] = [];

const processQueue = (token: string | null, error: unknown = null) => {
	for (const { resolve, reject } of pendingQueue) {
		token ? resolve(token) : reject(error);
	}
	pendingQueue = [];
};

apiAuth.interceptors.response.use(
	(response) => response,
	async (error: AxiosError) => {
		const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

		if (error.response?.status !== 401 || originalRequest._retry) {
			return Promise.reject(error);
		}

		originalRequest._retry = true;

		// Refresh уже идёт — встаём в очередь
		if (isRefreshing) {
			return new Promise<string>((resolve, reject) => {
				pendingQueue.push({ resolve, reject });
			}).then((token) => {
				originalRequest.headers.Authorization = `Bearer ${token}`;
				return apiAuth(originalRequest);
			});
		}

		// Первый 401 — запускаем refresh
		isRefreshing = true;

		try {
			const authStore = useAuthStore();
			const refreshed = await authStore.refreshAccessToken();

			if (refreshed && authStore.accessToken) {
				const newToken = authStore.accessToken;
				processQueue(newToken);
				originalRequest.headers.Authorization = `Bearer ${newToken}`;
				return apiAuth(originalRequest);
			}

			processQueue(null, error);
			return Promise.reject(error);
		} catch (refreshError) {
			processQueue(null, refreshError);
			return Promise.reject(refreshError);
		} finally {
			isRefreshing = false;
		}
	}
);

export default apiAuth;
