import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

const STORAGE_KEY = 'locale';

export const languages = [
  { key: 'ru', label: 'Русский' },
  { key: 'kk', label: 'Қазақша' },
] as const;

export type LangKey = (typeof languages)[number]['key'];

export function useLocale() {
  const { locale } = useI18n();

  const currentLang = computed(() =>
    languages.find(l => l.key === locale.value) ?? languages[0]
  );

  const switchLang = (key: LangKey) => {
    locale.value = key;
    localStorage.setItem(STORAGE_KEY, key);
  };

  return { locale, currentLang, languages, switchLang };
}

/** Читает сохранённую локаль — вызывать при инициализации i18n */
export function getSavedLocale(): LangKey {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && languages.some(l => l.key === saved)) return saved as LangKey;
  return 'ru';
}
