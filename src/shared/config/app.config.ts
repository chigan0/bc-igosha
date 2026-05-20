import i18n from '@core/shared/lib/i18n';

const t = i18n.global.t;

export interface AppConfig {
	name: string;
	brand: string;
}

export const APP = {
	name: '',
	get description() { return t('config.appDescription') },
	get copyright() { return t('shared.appCopyright', { year: new Date().getFullYear(), name: APP.name }) },
	brand: '',
};
