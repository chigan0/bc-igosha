import { ref, onMounted, onBeforeUnmount } from 'vue';

const MOBILE_BREAKPOINT = 1100;

// singleton state — shared across all callers
const isMobile = ref(
	typeof window !== 'undefined'
		? window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`).matches
		: false
);

let refCount = 0;
let mq: MediaQueryList | null = null;

const onMqChange = (e: MediaQueryListEvent) => {
	isMobile.value = e.matches;
};

export function useIsMobile() {
	onMounted(() => {
		if (refCount === 0) {
			mq = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`);
			isMobile.value = mq.matches;
			mq.addEventListener('change', onMqChange);
		}
		refCount++;
	});

	onBeforeUnmount(() => {
		refCount--;
		if (refCount === 0 && mq) {
			mq.removeEventListener('change', onMqChange);
			mq = null;
		}
	});

	return { isMobile };
}
