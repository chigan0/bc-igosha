import { defineStore } from 'pinia';
import axios from 'axios';
import apiAuth from '../api/apiAuth';
import type { UserState } from '@core/shared/types/accounts.type';
import { AUTH, API_PATHS } from '@core/shared/config';
import { useAuthStore } from './auth.store';
import i18n from '@core/shared/lib/i18n';

export const useUserStore = defineStore('user', {
	state: (): UserState => ({
		uuid:        null,
		email:       null,
		username:    null,
		firstName:   null,
		lastName:    null,
		phone:       null,
		isSuperuser: false,
		avatar:      null,
		permissions: [],
		pending:     true,
		errorState:  false,
		error:       null,
	}),

	actions: {
		setProfile(payload: Record<string, any> = {}) {
			this.uuid        = payload.uuid        ?? null;
			this.email       = payload.email       ?? null;
			this.username    = payload.username    ?? null;
			this.firstName   = payload.firstName   ?? null;
			this.lastName    = payload.lastName    ?? null;
			this.phone       = payload.phone       ?? null;
			this.isSuperuser = payload.isSuperuser ?? false;
			this.avatar      = payload.avatar      ?? null;
			this.permissions = payload.permissions ?? [];
		},

		async fetchMe() {
			this.pending = true;
			this.error = null;

			try {
				const authStore = useAuthStore();

				const { data } = await axios.get(AUTH.getEndpoint('me'), {
					withCredentials: true,
					headers: authStore.accessToken
						? { Authorization: `Bearer ${authStore.accessToken}` }
						: {},
				});

				this.setProfile(data);
			}

			catch (err: any) {
				const status = err.response?.status;
				console.log(err, AUTH)// AUTH.getEndpoint('me'))

				if (!status || status >= 500) {
					try { await apiAuth.get(API_PATHS.ping); } catch { /* silent */ }
				}

				this.error = err.response?.data?.detail || i18n.global.t('shared.errorLoadProfile');
				this.errorState = true;
			}

			finally {
				this.pending = false;
			}
		},

		clearUser() {
			this.setProfile();
			this.error = null;
			this.errorState = false;
		},
	},
});
