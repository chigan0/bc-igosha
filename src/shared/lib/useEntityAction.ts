import { computed, isReadonly, toRaw, type Ref } from "vue";

export const useEntityAction = <T extends object>(
	items: Ref<T | T[]>,
	defaultObj: T | (() => T)
) => {

	if (isReadonly(items)) {
		throw new Error('[useEntityAction] items is readonly. This hook expects a mutable ref.');
	}

	const isArray = computed(() => Array.isArray(items.value));
	const isSingle = computed(() => !isArray.value);

	const createDefault = (): T => {
		const rawDefault = typeof defaultObj === 'function' 
			? (defaultObj as () => T)() 
			: toRaw(defaultObj);

		return structuredClone(rawDefault);
	};

	
	const reset = () => items.value = isArray.value ? [] : createDefault();

	const addItem = () => {
		if (isArray.value){
			(items.value as T[]).push(createDefault());
			return
		}

		items.value = createDefault();
	};

	const removeItem = (index: number = 0) => {
		if (isArray.value) {
			const arr = items.value as T[];
			if (index >= 0 && index < arr.length) arr.splice(index, 1);
			return;
		}

		items.value = createDefault();
	};

	return {
		addItem,
		removeItem,
		createDefault,
		reset,
		isArray,
		isSingle
	};
};
