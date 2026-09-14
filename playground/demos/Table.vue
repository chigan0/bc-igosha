<script setup lang="ts">
	import { BcTable } from '@bibizyanki/bc-vue-ui';
	import type { TableColumn, TableRow } from '@bibizyanki/bc-vue-ui';

	interface Employee extends TableRow {
		id: string;
		name: string;
		role: string;
	}

	const employees: Employee[] = [
		{ id: '1', name: 'Алексей', role: 'Frontend' },
		{ id: '2', name: 'Мария', role: 'Дизайнер' },
		{ id: '3', name: 'Данияр', role: 'Backend' },
	];

	const schema: TableColumn<Employee>[] = [
		{ key: 'name', placeholder: 'Имя' },
		{ key: 'role', placeholder: 'Роль' },
	];

	const loader = async () => ({
		success: true as const,
		rows: employees,
		pagination: { totalItems: employees.length, totalPages: 1, currentPage: 1 },
	});

	// Пустая таблица — loader отдаёт 0 строк, BcDataTable сам рисует
	// встроенное empty-state (иконка + t('bc.table.emptyTitle')).
	const emptyLoader = async () => ({
		success: true as const,
		rows: [] as Employee[],
		pagination: { totalItems: 0, totalPages: 1, currentPage: 1 },
	});
</script>

<template>
	<bc-table :schema="schema" :loader="loader" />

	<bc-table :schema="schema" :loader="emptyLoader" />
</template>
