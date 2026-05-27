import { reactive, computed, type ComputedRef } from 'vue';

const _counts = reactive<Record<string, number>>({});

export function _groupIncrement(group: string): void {
	_counts[group] = (_counts[group] ?? 0) + 1;
}

export function _groupDecrement(group: string): void {
	_counts[group] = Math.max(0, (_counts[group] ?? 0) - 1);
}

export function useRequestGroup(group: string): { isPending: ComputedRef<boolean> } {
	return {
		isPending: computed(() => (_counts[group] ?? 0) > 0),
	};
}

export function defineRequestGroups<T extends Record<string, string>>(groups: T): Readonly<T> {
	return Object.freeze({ ...groups });
}
