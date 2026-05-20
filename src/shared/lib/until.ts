import { watch } from 'vue';

export function until(condition: () => boolean): Promise<void> {
	return new Promise(resolve => {
		if (condition()) return resolve();
		const stop = watch(condition, (val) => {
			if (val) { stop(); resolve(); }
		});
	});
}
