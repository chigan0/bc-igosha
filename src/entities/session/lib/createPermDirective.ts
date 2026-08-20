import type { Directive } from 'vue';
import { usePermissions } from './usePermissions';

export type PermCheckValue = string | string[];

function isAllowed(value: PermCheckValue, modifiers: Partial<Record<string, boolean>>): boolean {
	const { can, canAny, canAll } = usePermissions();
	if (Array.isArray(value)) return modifiers.all ? canAll(...value) : canAny(...value);
	return can(value);
}

// invert=false → v-can (виден, если права есть); invert=true → v-cant (виден, если прав нет).
export function createPermDirective(invert: boolean): Directive<HTMLElement, PermCheckValue> {
	const apply = (
		el: HTMLElement,
		binding: { value: PermCheckValue; modifiers: Partial<Record<string, boolean>> },
	) => {
		const allowed = isAllowed(binding.value, binding.modifiers);
		el.style.display = (allowed !== invert) ? '' : 'none';
	};

	return { mounted: apply, updated: apply };
}
