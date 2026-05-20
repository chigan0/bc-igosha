import { createI18n } from 'vue-i18n'
import { getSavedLocale } from './useLocale'
import { ru as sharedRu, kk as sharedKk } from '../i18n'
import { ru as configRu, kk as configKk } from '../config/i18n'

const i18n = createI18n({
	legacy: false,
	locale: getSavedLocale(),
	fallbackLocale: 'ru',
	messages: {
		ru: { shared: sharedRu, config: configRu },
		kk: { shared: sharedKk, config: configKk },
	},
})

export default i18n
