import type { Ref } from 'vue';
import type { LoadResult, TableRow } from '@bibizyanki/bc-vue-ui';

// Адаптер между BcTable (ждёт { page, filters } → LoadResult<T>) и useCrud/useRequest
// (fetchAll/error/pagination). Общая часть одинакова для всех таблиц — отличается только
// маппинг API-объекта в строку таблицы, его и передают отдельным аргументом.
export function useTableLoader<TApi, TRow extends TableRow>(
	fetchAll: (params?: Record<string, unknown>) => Promise<TApi[]>,
	error: Ref<string | null>,
	pagination: Ref<{ totalItems: number; totalPages: number; currentPage: number } | null>,
	mapRow: (item: TApi) => TRow,
) {
	return async ({ page, filters }: { page: number; filters?: Record<string, unknown> }): Promise<LoadResult<TRow>> => {
		const data = await fetchAll({ ...filters, page });
		if (error.value) return { success: false, error: 'Ошибка загрузки' };
		return {
			success: true,
			rows: (data ?? []).map(mapRow),
			pagination: pagination.value ?? undefined,
		};
	};
}
