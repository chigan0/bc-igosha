<script setup lang="ts">
	const sections = [
		{ to: '/playground/buttons', title: 'Buttons', description: 'BcBtn, BcDotsBtn' },
		{ to: '/playground/inputs', title: 'Inputs & Forms', description: 'BcInput, BcCheckbox, BcDropdown' },
		{ to: '/playground/modals', title: 'Modals', description: 'Modal: center, bottom, left, right' },
		{ to: '/playground/tables', title: 'Tables', description: 'BcTable: сортировка, форматирование, слоты' },
		{ to: '/playground/tabs', title: 'Tabs & Pagination', description: 'BcTabs, BcPagination' },
		{ to: '/playground/indicators', title: 'Indicators & States', description: 'BooleanIndicator, StatusDot, Skeleton, EmptyPlaceholder' },
		{ to: '/playground/forms', title: 'Forms', description: 'BcFormCreate: schema-driven формы, валидация, слоты' },
		{ to: '/playground/permissions', title: 'Permissions', description: 'usePermissions, v-can директива, RBAC' },
		{ to: '/playground/crud', title: 'CRUD', description: 'useCrud: API, permissions, pending, error handling' },
		{ to: '/playground/confirm-modal', title: 'Confirm Modal', description: 'BcConfirmModal: danger, warning, default, async confirm' },
		{ to: '/playground/experiment', title: 'Experiment', description: 'Sandbox для экспериментов' },
	];
</script>

<template>
	<div class="flex-col gap-24">
		<div class="flex-col gap-4">
			<h3>UI Kit Playground</h3>
			<p class="color-secondary font-0d875">
				Интерактивная документация компонентов. Выберите раздел для просмотра примеров и описания API.
			</p>
		</div>

		<div class="overview-grid">
			<router-link
				v-for="section in sections"
				:key="section.to"
				:to="section.to"
				class="overview-card flex-col gap-8"
			>
				<h5>{{ section.title }}</h5>
				<p class="color-secondary font-0d75">{{ section.description }}</p>
			</router-link>
		</div>
	</div>
</template>

<style scoped>
	.overview-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
		gap: 16px;
	}

	.overview-card {
		padding: 20px;
		border: 1px solid var(--gray-50);
		border-radius: 12px;
		transition: border-color .2s, box-shadow .2s;
		color: inherit;
	}

	.overview-card:hover {
		border-color: var(--color-brand-dark);
		box-shadow: 0 2px 8px rgba(0, 0, 0, .06);
	}
</style>
