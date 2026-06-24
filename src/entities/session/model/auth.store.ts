import { defineStore } from 'pinia';
import axios, { AxiosError } from 'axios';
import type { AuthState } from '@core/shared/types/accounts.type';
import { isTokenValid, getTokenRefreshDelay } from '@core/shared';
import { AUTH, APP } from '@core/shared/config';

let refreshTimer: ReturnType<typeof setTimeout> | null = null;
export const toLogin = (to: string | null = null ) => {
	if (!AUTH.loginUrl) {
		window.location.href = to ? `/login?next=${encodeURIComponent(to)}` : '/login';
		return;
	}

	const loginUrl = new URL(AUTH.loginUrl);
	const nextUrl = new URL(to || '/', window.location.origin);

	loginUrl.searchParams.set('next', nextUrl.href);
    loginUrl.searchParams.set('service', APP.name);

	window.location.href = loginUrl.toString();
}

export const useAuthStore = defineStore('auth', {
	state: (): AuthState => ({
		accessToken:  null,
		isSubscribed: false,
		initialized:  false,
	}),

	getters: {
		isAuthenticated: (state) =>
			!!state.accessToken && isTokenValid(state.accessToken, AUTH.tokenBufferSeconds),
	},

	actions: {
		handleNewToken(token: string) {
			this.accessToken = token;
			localStorage.setItem(AUTH.localStorageKey, token);

			if (refreshTimer) clearTimeout(refreshTimer);

			const delay = getTokenRefreshDelay(token, AUTH.tokenBufferSeconds);
			if (delay && delay > 0) {
				refreshTimer = setTimeout(() => this.refreshAccessToken(), delay);
			}
		},

		async refreshAccessToken(): Promise<boolean> {
			try {
				const { data } = await axios.post(
					AUTH.getEndpoint('refresh'), 
					{}, 
					{ withCredentials: true }
				);

				if (data.accessToken) {
					this.handleNewToken(data.accessToken);
					return true;
				}

				return false;
			} catch(error) {
				const axiosError = error as AxiosError;

				if (axiosError.response?.status === 401) {
					await this.logout()
				}

				return false;
			}
		},

		subscribeToTokenChanges() {
			if (this.isSubscribed) return;
			this.isSubscribed = true;

			window.addEventListener('storage', (event) => {
				if (event.key !== AUTH.localStorageKey) return;

				if (!event.newValue) {
					this.clearLocal();
					return;
				}

				if (isTokenValid(event.newValue, AUTH.tokenBufferSeconds)) {
					this.handleNewToken(event.newValue);
				}
			});
		},

		async initAuth() {
			if (this.initialized) return;
			this.initialized = true;

			if (this.accessToken && isTokenValid(this.accessToken, AUTH.tokenBufferSeconds)) {
				this.subscribeToTokenChanges();
				return;
			}

			const stored = localStorage.getItem(AUTH.localStorageKey);
			if (stored && isTokenValid(stored, AUTH.tokenBufferSeconds)) {
				this.handleNewToken(stored);
				this.subscribeToTokenChanges();
				return;
			}

			const refreshed = await this.refreshAccessToken();
			if (refreshed) {
				this.subscribeToTokenChanges();
				return;
			}

			this.clearLocal();
		},

		clearLocal() {
			localStorage.removeItem(AUTH.localStorageKey);
			this.accessToken = null;

			if (refreshTimer) {
				clearTimeout(refreshTimer);
				refreshTimer = null;
			}
		},

		async logout() {
			try {
				await axios.post(
					AUTH.getEndpoint('logout'),
					{},
					{
						withCredentials: true,
						headers: this.accessToken
							? { Authorization: `Bearer ${this.accessToken}` }
							: {},
					},
				);
			} catch { /* silent */ }

			toLogin();
			this.clearLocal();
		},
	},
});
