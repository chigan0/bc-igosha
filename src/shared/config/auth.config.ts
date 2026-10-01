import i18n from '@core/shared/lib/i18n';
import { APP } from './app.config';

const t = i18n.global.t;

export const AUTH_PAGE = {
	decoreImage: new URL('@core/shared/assets/img/decore.svg', import.meta.url).href,
	get decoreText() { return t('config.authDecoreText', { name: APP.name }) },
};

interface AUTH {
	localStorageKey: string;
	tokenBufferSeconds: number;
	authBaseUrl: string;
	loginUrl: string;
	paths: {
		refresh: string;
		logout: string;
		me: string;
	};
	redirects: {
		afterLogin: string;
	};
	getEndpoint(pathKey: keyof typeof AUTH.paths): string;
}

export const AUTH: AUTH = {
	localStorageKey: 'authToken',
	tokenBufferSeconds: 10,
	authBaseUrl: import.meta.env.VITE_AUTH_BASE_URL as string,
	loginUrl: import.meta.env.VITE_AUTH_LOGIN_URL as string,
	paths: {
		refresh: 'auth/refresh/',
		logout:  'auth/logout/',
		me:      'accounts/me/',
	},
	redirects: {
		afterLogin: '/home',
	},

	getEndpoint(pathKey: keyof typeof AUTH.paths): string {
		console.log(this.authBaseUrl)
		return new URL(this.paths[pathKey], this.authBaseUrl).toString();
	}
} as const;
