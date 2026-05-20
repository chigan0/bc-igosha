import type { NormalizedFilters } from '@core/shared/types';
import type { TableFilters } from '@bibizyanki/bc-vue-ui';

export function mapFiltersToTable(
	filters: NormalizedFilters,
	placeholders: Record<string, string>,
): TableFilters {
	return Object.fromEntries(
		Object.entries(filters).map(([key, f]) => {
			const placeholder = f.label ?? placeholders[key] ?? key;
			if (f.widget === 'input') {
				return [key, { type: 'input' as const, placeholder, priority: f.priority }];
			}
			return [key, { type: 'select' as const, placeholder, options: f.choices, priority: f.priority }];
		}),
	);
}
