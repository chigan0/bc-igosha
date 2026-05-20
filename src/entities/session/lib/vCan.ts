import type { Directive } from 'vue';
import { usePermissions } from './usePermissions';

export const vCan: Directive<HTMLElement, string | string[]> = {
	mounted(el, binding) {
		check(el, binding);
	},
	updated(el, binding) {
		check(el, binding);
	},
};

function check(
	el: HTMLElement,
	binding: { value: string | string[]; modifiers: Partial<Record<string, boolean>> },
) {
	const { can, canAny, canAll } = usePermissions();
	const perms = binding.value;

	let allowed: boolean;

	if (Array.isArray(perms)) {
		allowed = binding.modifiers.all ? canAll(...perms) : canAny(...perms);
	} else {
		allowed = can(perms);
	}

	el.style.display = allowed ? '' : 'none';
}
