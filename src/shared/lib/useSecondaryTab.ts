import { ref, nextTick } from 'vue';
import { useLocalStorage } from '@bibizyanki/bc-vue-ui';
import type { StorageAdapter } from '@bibizyanki/bc-vue-ui';

// Синглтон — один activeTab на всё приложение (как useIsMobile). SecondarySidebar
// в триггер-режиме пишет сюда, страница читает напрямую или через PageFrame-эмит.
const activeTab = ref<string | null>(null);

// Тикает на КАЖДЫЙ setTab(), даже если key тот же самый (повторный клик на уже
// активный таб). watch(activeTab) один — Vue не вызовет его при записи того же
// значения, а "триггер" должен стрелять на каждый клик, не только на смену ключа.
const tabTick = ref(0);

// Персист всегда через localStorage (ключ = memoryKey) — как memory="local" в BcTabs.
let adapter: StorageAdapter | null = null;

export function useSecondaryTab() {
	const setTab = (key: string) => {
		activeTab.value = key;
		tabTick.value++;
		adapter?.update(key);
	};

	/**
	 * То же самое, но без tabTick — для scroll-spy и подобного "внешнего" выставления
	 * активного таба. setTab() бампает tabTick, на который страница обычно вешает
	 * goTo()/скролл (клик в сайдбаре → подсветить И проскроллить). Если scroll-spy на
	 * той же странице тоже дёрнет обычный setTab() при скролле — получится цикл:
	 * скролл → setTab → tabTick → goTo → скролл. setTabSilent только подсвечивает
	 * пункт в сайдбаре (он читает activeTab) и персистит, скролл не триггерит.
	 */
	const setTabSilent = (key: string) => {
		if (activeTab.value === key) return;
		activeTab.value = key;
		adapter?.update(key);
	};

	/**
	 * Восстанавливает activeTab под конкретную секцию (обычно вызывает SecondarySidebar
	 * на своём route.meta.secondarySidebar). memoryKey — обычно route.name: разные
	 * страницы не путают друг друга.
	 *
	 * Без внутреннего "уже восстанавливали" гварда — вызывающая сторона (SecondarySidebar)
	 * сама решает когда звать повторно; её локальный guard естественно сбрасывается на
	 * каждый ремаунт (переход со страницы и обратно), в отличие от модульной переменной
	 * здесь, которая жила бы на всю сессию и резала бы законный повторный сигнал.
	 */
	const restore = (memoryKey: string, defaultTab?: string) => {
		adapter = useLocalStorage(memoryKey);
		activeTab.value = adapter.init(defaultTab);

		// restore() отрабатывает на setup() SecondarySidebar — раньше, чем
		// смонтируется сама страница и её watch(tabTick) успеет подписаться,
		// и раньше, чем в DOM появятся секции для скролла. nextTick — уже после
		// того, как текущий рендер (включая страницу) применился к DOM.
		if (activeTab.value != null) nextTick(() => tabTick.value++);
	};

	return { activeTab, tabTick, setTab, setTabSilent, restore };
}
