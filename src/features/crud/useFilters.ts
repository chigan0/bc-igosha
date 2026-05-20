import { ref, type Ref } from 'vue';
import { apiAuth } from '@core/entities/session';
import type { FiltersSchema, AsyncSelectFilter, SelectFilter, InputFilter, NormalizedFilters } from '@core/shared/types';

interface UseFiltersResult {
	filters: Ref<NormalizedFilters>;
	loading: Ref<boolean>;
	fetchFilters: () => Promise<void>;
}

export function useFilters(apiPath: string): UseFiltersResult {
	const filters = ref<NormalizedFilters>({});
	const loading = ref(false);

	const fetchFilters = async () => { 
		loading.value = true;
		try {
			const res = await apiAuth.options(apiPath);
			const raw: FiltersSchema = res.data?.GET?.filters ?? {};

			const asyncEntries = Object.entries(raw).filter(
				([, f]) => f.widget === 'async-select',
			) as [string, AsyncSelectFilter][];

			const resolved = await Promise.all(
				asyncEntries.map(async ([key, f]) => {
					const { data } = await apiAuth.get(f.source);
					const items: any[] = Array.isArray(data) ? data : (data.data ?? []);
					return [key, {
						widget: 'select' as const,
						lookups: f.lookups,
						label: f.label,
						priority: f.priority,
						choices: items.map(item => ({
							value: item[f.value_key],
							label: item[f.label_key],
						})),
					}] as [string, SelectFilter];
				}),
			);

			const normalized: NormalizedFilters = {};
			for (const [key, f] of Object.entries(raw)) {
				if (f.widget === 'select') normalized[key] = f;
				if (f.widget === 'input')  normalized[key] = f as InputFilter;
			}
			for (const [key, f] of resolved) {
				normalized[key] = f;
			}

			filters.value = normalized;
		} finally {
			loading.value = false;
		}
	};

	return { filters, loading, fetchFilters };
}
