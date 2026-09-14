<script setup lang="ts">
	import { computed } from 'vue';
	import SidebarSectionItem from './SidebarSectionItem.vue';
	import { sidebarConfig } from '@core/shared/config';
	import { usePermissions } from '@core/entities/session';

	const { can, canAny } = usePermissions();
	const emit = defineEmits<{ navigate: [] }>();

	const filteredSections = computed(() =>
		sidebarConfig
			.map(section => ({
				...section,
				items: section.items.filter(item => !item.permission || (Array.isArray(item.permission) ? canAny(...item.permission) : can(item.permission))),
			}))
			.filter(section => section.items.length > 0)
	);
</script>

<template>
	<div class="sidebar-nav__container flex-col">
		<div
			class="sidebar-nav__section flex-col gap-20"
			v-for="sidebarSection, index in filteredSections" :key="`sidebar-section__${index}`"
		>
			<h5 v-text="sidebarSection.title" v-if="sidebarSection.title" class="sidebar-nav__section-title"></h5>
			<div class="section-decore-title" v-else></div>

			<ul class="section-items flex-col">
				<li v-for="sidebarItem, index in sidebarSection.items" :key="`sidebar-item__${index}`">
					<sidebar-section-item v-bind="sidebarItem" @navigate="emit('navigate')" />
				</li>
			</ul>
		</div>
	</div>
</template>

<style scoped>
	.sidebar-nav__container {
		height: 100%;
		overflow-y: auto;
		overflow-x: hidden;
		gap: var(--sidebar-section-gap, 32px);
	}

	.sidebar-nav__section > h5 {
		text-transform: uppercase;
		color: var(--color-primary-600);
		font-size: .75rem
	}

	.sidebar-nav__container::-webkit-scrollbar {
		width: 5px;
		background-color: var(--color-sidebar-bg);
	}

	.sidebar-nav__container::-webkit-scrollbar-thumb {
		background-color: var(--color-primary-600);
		border-radius: 12px;
	}

	.section-items{
		gap: var(--sidebar-item-gap, 4px);
	}

	.section-decore-title{
		height: 1px;
		width: 100%;
		background-color: var(--sidebar-divider-color, rgba(255, 255, 255, .1));
	}

	.sidebar-nav__section-title{
		white-space: nowrap;
		text-overflow: ellipsis;
	}

	.sidebar-nav-mini{
		--content-pos: center;
		--text-display: none;
		--text-white-space: nowrap;
		/* --text-display: -10px; */
		gap: 8px;
	}

	.sidebar-nav-mini .sidebar-nav__section-title{
		display: none;
		white-space: nowrap;
		/* overflow: hidden; */
		text-overflow: ellipsis;
	}
</style>