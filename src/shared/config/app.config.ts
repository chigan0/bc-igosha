import i18n from '@/shared/lib/i18n';

const t = i18n.global.t;

export const APP = {
	name: "BC Igosha",
	get description() { return t('config.appDescription') },
	get copyright() { return t('shared.appCopyright', { year: new Date().getFullYear(), name: APP.name }) },
	brand: "bc-core",
};
