import { onMounted } from 'vue';

interface Options {
	/** Куда выравнивать элемент при скролле. По умолчанию 'start'. */
	block?: ScrollLogicalPosition;
	/** Доскроллить к текущему #hash при монтировании (роутерный scrollBehavior это гасит). По умолчанию true. */
	scrollOnMount?: boolean;
}

/**
 * Кликабельные якоря секций: `goTo(id)` проставляет `#id` в URL и плавно
 * скроллит к элементу с этим `id`. Используй на заголовках-разделах.
 */
export function useSectionAnchor(options: Options = {}) {
	const block = options.block ?? 'start';

	function goTo(id: string) {
		const el = document.getElementById(id);
		if (!el) return;
		history.replaceState(history.state, '', `#${id}`);
		el.scrollIntoView({ behavior: 'smooth', block });
	}

	onMounted(() => {
		if (options.scrollOnMount === false) return;
		const id = decodeURIComponent(location.hash.slice(1));
		if (id) requestAnimationFrame(() => goTo(id));
	});

	return { goTo };
}
