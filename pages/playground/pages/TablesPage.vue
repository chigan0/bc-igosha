<script setup lang="ts">
	import { ref } from 'vue';
	import { BcTable, BcToggle, type TableColumn } from '@/shared/ui';

	const tt = ref(false);

	const schema: TableColumn[] = [
		{ key: "id", placeholder: "ID", textAlign: "center", sortable: true, maxWidth: "60px", minWidth: "60px" },
		{ key: "name", placeholder: "Название", minWidth: "200px", sortable: true },
		{ key: "status", placeholder: "Статус", minWidth: "140px" },
		{ key: "priority", placeholder: "Приоритет", minWidth: "120px", sortable: true },
		{ key: "created", placeholder: "Создано", minWidth: "160px", sortable: true, type: "date" },
		{ key: "price", placeholder: "Сумма", minWidth: "120px", sortable: true, type: "number",
			format: (value) => value ? `${Number(value).toLocaleString('ru-RU')} ₸` : '—'
		},
	];

	const rows = [
		{ id:  1, name: "Ноутбук Lenovo ThinkPad",       status: "В наличии", priority: "Высокий", created: "2025-09-15", price: 450000  },
		{ id:  2, name: "Монитор Dell 27\"",              status: "Под заказ", priority: "Средний", created: "2025-10-01", price: 185000  },
		{ id:  3, name: "Клавиатура Keychron K2",         status: "В наличии", priority: "Низкий",  created: "2025-11-20", price: 32000   },
		{ id:  4, name: "Мышь Logitech MX Master",        status: "В наличии", priority: "Низкий",  created: "2025-08-05", price: 45000   },
		{ id:  5, name: "Сервер HP ProLiant",             status: "Ожидание",  priority: "Высокий", created: "2025-12-01", price: 1200000 },
		{ id:  6, name: "Наушники Sony WH-1000XM5",       status: "В наличии", priority: "Средний", created: "2026-01-10", price: 98000   },
		{ id:  7, name: "Веб-камера Logitech C925e",      status: "Под заказ", priority: "Низкий",  created: "2026-01-22", price: 28500   },
		{ id:  8, name: "Принтер HP LaserJet Pro",        status: "В наличии", priority: "Средний", created: "2026-02-03", price: 75000   },
		{ id:  9, name: "UPS APC Back-UPS 650VA",         status: "Ожидание",  priority: "Высокий", created: "2026-02-14", price: 22000   },
		{ id: 10, name: "Роутер MikroTik hEX S",         status: "В наличии", priority: "Средний", created: "2026-02-28", price: 18500   },
		{ id: 11, name: "SSD Samsung 970 EVO 1TB",        status: "В наличии", priority: "Низкий",  created: "2026-03-05", price: 41000   },
		{ id: 12, name: "Планшет Apple iPad Air",         status: "Под заказ", priority: "Высокий", created: "2026-03-18", price: 320000  },
		{ id: 13, name: "Проектор Epson EB-X51",          status: "Ожидание",  priority: "Средний", created: "2026-04-02", price: 145000  },
		{ id: 14, name: "Телефон Cisco IP Phone 8841",    status: "В наличии", priority: "Низкий",  created: "2026-04-15", price: 62000   },
		{ id: 15, name: "Стол-трансформер Ergotron LX",  status: "Под заказ", priority: "Высокий", created: "2026-05-01", price: 88000   },
	];
</script>

<template>
	<div class="flex-col gap-32">
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>BcTable</h4>
				<p class="color-secondary font-0d875">
					Таблица с сортировкой по колонкам (клик на заголовок: asc &rarr; desc &rarr; без сортировки).
					Схема задаётся через <code>schema: TableColumn[]</code> &mdash; каждая колонка: <code>key</code>,
					<code>placeholder</code>, <code>minWidth</code>, <code>maxWidth</code>, <code>sortable</code>,
					<code>type</code> (string | number | date), <code>format(value, row)</code> для кастомного отображения.
				</p>
				<p class="color-secondary font-0d875">
					Кастомные ячейки через слоты: <code>#cell-{key}</code> с пропсами <code>{ value, row }</code>.
				</p>
			</div>

			<bc-table 
				:schema="schema" 
				:rows="rows"
				style="min-height: 300px; height: 50vh;"
			>
				<template #cell-status="{ value }">
					<span
						class="font-0d875 font-600"
						:style="{ color: value === 'В наличии' ? 'var(--color-success)' : value === 'Ожидание' ? 'var(--color-warning)' : 'var(--color-secondary)' }"
					>
						{{ value }}
					</span>
				</template>

				<template #cell-priority="{ value }">
					<span
						class="font-0d875"
						:style="{ color: value === 'Высокий' ? 'var(--color-error)' : value === 'Средний' ? 'var(--color-warning)' : 'var(--color-secondary)' }"
					>
						{{ value }}
					</span>
				</template>
			</bc-table>

			<bc-toggle v-model="tt"/>
		</section>
	</div>
</template>

