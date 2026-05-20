<script setup lang="ts">
	import { ref } from 'vue';
	import { BcTabs, BcPagination } from '@/shared/ui';

	const activeTab = ref('overview');
	const tabItems = [
		{ key: 'overview', placeholder: 'Обзор' },
		{ key: 'details', placeholder: 'Детали' },
		{ key: 'history', placeholder: 'История' },
		{ key: 'settings', placeholder: 'Настройки' },
	];

	const currentPage = ref(1);
	const totalPages = 12;
</script>

<template>
	<div class="flex-col gap-32">
		<!-- BcTabs -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>BcTabs</h4>
				<p class="color-secondary font-0d875">
					Табы для переключения контента. Пропсы: <code>items</code> (массив {key, placeholder}),
					<code>v-model</code> для активного таба, <code>defaultKey</code>.
					Эмиты: <code>change</code>.
				</p>
			</div>

			<div class="flex-col gap-16">
				<bc-tabs v-model="activeTab" :items="tabItems" />
				<div class="content-block" style="padding: 16px; border-radius: 12px; background: var(--gray-25);">
					<p class="font-0d875">Активный таб: <strong>{{ activeTab }}</strong></p>
				</div>
			</div>
		</section>

		<!-- BcPagination -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>BcPagination</h4>
				<p class="color-secondary font-0d875">
					Пагинация с ellipsis. Пропсы: <code>totalPages</code>, <code>v-model</code> (текущая страница),
					<code>siblingCount</code> (соседних страниц вокруг текущей), <code>boundaryCount</code> (страниц по краям).
				</p>
			</div>

			<div class="flex-col gap-12">
				<bc-pagination v-model="currentPage" :total-pages="totalPages" />
				<span class="font-0d75 color-secondary">Страница: {{ currentPage }} / {{ totalPages }}</span>
			</div>
		</section>
	</div>
</template>
