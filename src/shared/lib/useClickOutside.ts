import { onMounted, onBeforeUnmount, type Ref } from 'vue';

export function useClickOutside(
	targetRef: Ref<HTMLElement | null>,
	callback: () => void
) {
	const handler = (e: MouseEvent) => {
		if (targetRef.value && !targetRef.value.contains(e.target as Node)) {
			callback();
		}
	};

	onMounted(() => document.addEventListener('click', handler));
	onBeforeUnmount(() => document.removeEventListener('click', handler));
}
