import i18n from '@core/shared/lib/i18n';

const t = i18n.global.t;

export interface AppConfig {
	name:           string;
	brand:          string;
	preloaderText?: string;
}

export const APP = {
	name:          'BC',
	preloaderText: 'BC\nCore',
	get description() { return t('config.appDescription', { name: APP.name }) },
	get copyright() { return t('shared.appCopyright', { year: new Date().getFullYear(), name: APP.name }) },
	brand: 'BC',
};
