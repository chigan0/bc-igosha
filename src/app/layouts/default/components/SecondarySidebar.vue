<script setup lang="ts">
	import { watch } from 'vue';
	import { useRoute } from 'vue-router';
	import { BcBtn } from '@bibizyanki/bc-vue-ui';
	import { useSecondaryTab } from '@core/shared';
	import type { SecondarySidebarConfig } from '@core/shared';

	const props = defineProps<{ config: SecondarySidebarConfig }>();

	const route = useRoute();
	const { activeTab, setTab, restore } = useSecondaryTab();

	// Ключ — route.name: разные страницы не путают чужой activeTab. Дефолт — первый
	// триггер-пункт конфига, чтобы при первом заходе (без сохранённого значения)
	// таб не был пустым. immediate — секция может смениться и без размонтирования
	// (route.meta.secondarySidebar у нового роута), restore сам не даст повторить работу.
	watch(
		() => [String(route.name), props.config] as const,
		([routeKey, config]) => restore(routeKey, config.items.find(i => i.key)?.key),
		{ immediate: true },
	);
</script>

<template>
	<div class="secondary-sidebar flex-col gap-12">
		<h2 
			v-if="config.title" 
			class="secondary-sidebar__title font-0d875">
			{{ config.title }}
		</h2>

		<ul class="secondary-sidebar__list flex-col gap-4">
			<li v-for="item in config.items" :key="item.to ?? item.key">
				<!-- Режим "роутер" — обычная ссылка -->
				<router-link
					v-if="item.to"
					:to="item.to"
					class="secondary-sidebar__item"
					active-class="is-active"
				>
					{{ item.label }}
				</router-link>

				<!-- Режим "триггер" — без навигации, страница слушает useSecondaryTab().activeTab -->
				<bc-btn
					:btn-style="null"; 
					class="secondary-sidebar__item" 
					:class="{ 'is-active': activeTab === item.key }"
					@click="setTab(item.key)"
					v-else-if="item.key" 
				>
					{{ item.label }}
				</bc-btn>

				<!-- <button
					v-else-if="item.key"
					type="button"
					class="secondary-sidebar__item"
					:class="{ 'is-active': activeTab === item.key }"
					@click="setTab(item.key)"
				>
					{{ item.label }}
				</button> -->
			</li>
		</ul>
	</div>
</template>

<style scoped>
	.secondary-sidebar {
		padding: var(--secondary-sidebar-padding, 32px 12px);
		height: 100%;
	}

	.secondary-sidebar__title {
		padding-bottom: 8px;
		text-transform: uppercase;
		color: var(--secondary-sidebar-title-color, var(--color-black));
	}

	.secondary-sidebar__item {
		display: block;
		padding: var(--secondary-sidebar-item-padding, 8px);
		border-radius: var(--secondary-sidebar-item-radius, var(--radius-base));
		border: unset;
		width: 100%;
		text-align: start;
		font-weight: 500;
		font-size: var(--secondary-sidebar-item-font-size, .875rem);
		line-height: var(--secondary-sidebar-item-line-height, 20px);
		color: var(--secondary-sidebar-item-color, var(--color-black));
		transition: background .15s ease, color .15s ease;
	}

	.secondary-sidebar__list{
		flex: 1;
		min-height: 0;
		overflow-y: auto;
		overflow-x: hidden;

		/* Firefox */
		scrollbar-width: thin;
		scrollbar-color: var(--secondary-sidebar-scrollbar-thumb, var(--grey-400)) transparent;
	}

	.secondary-sidebar__list::-webkit-scrollbar{
		width: 5px;
	}

	.secondary-sidebar__list::-webkit-scrollbar-track{
		background: transparent;
	}

	.secondary-sidebar__list::-webkit-scrollbar-thumb{
		background-color: var(--secondary-sidebar-scrollbar-thumb, var(--grey-400));
		border-radius: 12px;
	}

	.secondary-sidebar__list::-webkit-scrollbar-thumb:hover{
		background-color: var(--secondary-sidebar-scrollbar-thumb-hover, var(--grey-500));
	}

	.secondary-sidebar__item:hover {
		background: var(--secondary-sidebar-hover-bg, var(--grey-50));
	}

	.secondary-sidebar__item.is-active {
		font-weight: 600;
		background: var(--secondary-sidebar-active-bg, #0000001A);
	}
</style>
