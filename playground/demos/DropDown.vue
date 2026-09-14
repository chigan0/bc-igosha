<script setup lang="ts">
	import { ref } from 'vue';
	import { BcDropdown, BcMultiSelect, type OptionKey } from '@bibizyanki/bc-vue-ui';
	import { BuildingOffice2Icon, CheckIcon, XCircleIcon } from '@heroicons/vue/24/outline';

	const depts = [
		{ key: 1, placeholder: 'Разработка' },
		{ key: 2, placeholder: 'Дизайн' },
		{ key: 3, placeholder: 'Продажи' },
		{ key: 4, placeholder: 'Поддержка' },
	];

	interface User {
		id: string;
		name: string;
	}

	const users: User[] = [
		{ id: 'u1', name: 'Алексей' },
		{ id: 'u2', name: 'Мария' },
		{ id: 'u3', name: 'Данияр' },
		{ id: 'u4', name: 'Ольга' },
		{ id: 'u5', name: 'Тимур' },
		{ id: 'u6', name: 'Сауле' },
	];
	const getUserKey = (u: User) => u.id;
	const getUserLabel = (u: User) => u.name;

	interface RichUser {
		id: string;
		name: string;
		role: string;
		color: string;
	}

	const richUsers: RichUser[] = [
		{ id: 'u1', name: 'Алексей', role: 'Frontend', color: '#4769F2' },
		{ id: 'u2', name: 'Мария', role: 'Дизайнер', color: '#DC2626' },
		{ id: 'u3', name: 'Данияр', role: 'Backend', color: '#059669' },
		{ id: 'u4', name: 'Ольга', role: 'QA', color: '#D97706' },
	];
	const getRichKey = (u: RichUser) => u.id;
	const getRichLabel = (u: RichUser) => u.name;
	const initial = (name: string) => name[0]?.toUpperCase() ?? '?';

	// BcDropdown — сколько вариантов, столько и v-model
	const basic = ref<OptionKey | null>(null);
	const noReset = ref<OptionKey | null>(2);
	const searchable = ref<OptionKey | null>(null);
	const sizeSm = ref<OptionKey | null>(null);
	const sizeLg = ref<OptionKey | null>(null);
	const customAttr = ref<string | null>(null);

	// BcMultiSelect
	const basicMulti = ref<string[]>([]);
	const maxTwo = ref<string[]>([]);
	const noSearch = ref<string[]>([]);
	const richMulti = ref<string[]>([]);
	const richDropdown = ref<OptionKey | null>(null);
</script>

<template>
	<div class="demo flex-col gap-16">
		<div class="demo__row">
			<span class="demo__label">Базовый</span>
			<bc-dropdown class="field-md" v-model="basic" :options="depts" placeholder="Отдел" />
		</div>

		<div class="demo__row">
			<span class="demo__label">Без «Не выбрано»</span>
			<bc-dropdown class="field-md" v-model="noReset" :options="depts" :reset-el="false" />
		</div>

		<div class="demo__row">
			<span class="demo__label">Поиск</span>
			<bc-dropdown class="field-md" v-model="searchable" :options="depts" searchable placeholder="Отдел" />
		</div>

		<div class="demo__row">
			<span class="demo__label">Loading</span>
			<bc-dropdown class="field-md" :model-value="null" :options="[]" loading placeholder="Отдел" />
		</div>

		<div class="demo__row">
			<span class="demo__label">Required</span>
			<bc-dropdown class="field-md" :model-value="null" :options="depts" required placeholder="Отдел" />
		</div>

		<div class="demo__row">
			<span class="demo__label">С ошибкой</span>
			<bc-dropdown class="field-md" :model-value="null" :options="depts" external-error-message="Выбери отдел" placeholder="Отдел" />
		</div>

		<div class="demo__row">
			<span class="demo__label">Readonly</span>
			<bc-dropdown class="field-md" :model-value="3" :options="depts" readonly />
		</div>

		<div class="demo__row">
			<span class="demo__label">Свой keyAttr/placeholderAttr</span>
			<bc-dropdown
				class="field-md"
				v-model="customAttr"
				:options="users"
				key-attr="id"
				placeholder-attr="name"
				placeholder="Пользователь"
			/>
		</div>

		<div class="demo__row">
			<span class="demo__label">Размеры</span>
			<div class="demo__set demo__set--wrap"> 
				<bc-dropdown class="field-sm grow-1" style="--bc-dropdown-min-w: 500px" v-model="sizeSm" :options="depts" placeholder="sm" />
				<bc-dropdown class="field-md grow-1" v-model="basic" :options="depts" placeholder="md" />
				<bc-dropdown class="field-lg grow-1" v-model="sizeLg" :options="depts" placeholder="lg" />
			</div>
		</div>

		<div class="demo__row">
			<span class="demo__label">MultiSelect</span>
			<bc-multi-select
				class="field-md"
				v-model="basicMulti"
				:options="users"
				:option-key="getUserKey"
				:option-label="getUserLabel"
				placeholder="Пользователь"
			/>
		</div>

		<div class="demo__row">
			<span class="demo__label">Лимит (max 2)</span>
			<bc-multi-select
				class="field-md"
				v-model="maxTwo"
				:options="users"
				:option-key="getUserKey"
				:option-label="getUserLabel"
				:max="2"
				placeholder="Максимум 2"
			/>
		</div>

		<div class="demo__row">
			<span class="demo__label">Без поиска</span>
			<bc-multi-select
				class="field-md"
				v-model="noSearch"
				:options="users"
				:option-key="getUserKey"
				:option-label="getUserLabel"
				:searchable="false"
				placeholder="Пользователь"
			/>
		</div>

		<div class="demo__row">
			<span class="demo__label">MultiSelect readonly</span>
			<bc-multi-select
				class="field-md"
				:model-value="['u1', 'u3']"
				:options="users"
				:option-key="getUserKey"
				:option-label="getUserLabel"
				readonly
			/>
		</div>

		<div class="demo__row">
			<span class="demo__label">Кастомная вёрстка (слоты)</span>
			<bc-dropdown class="field-md" v-model="richDropdown" :options="depts">
				<!-- #head — вместо голого текста в закрытой шапке -->
				<template #head="{ currentPlaceholder }">
					<span class="slot-head">
						<BuildingOffice2Icon class="slot-ic" />
						{{ currentPlaceholder }}
					</span>
				</template>

				<!-- #reset — свой текст пункта "не выбрано" -->
				<template #reset>
					<span class="slot-reset">
						<XCircleIcon class="slot-ic" />
						Сбросить отдел
					</span>
				</template>

				<!-- #option — вместо строки текста -->
				<template #option="{ placeholder }">
					<span class="slot-option">
						<span class="slot-dot" />
						{{ placeholder }}
					</span>
				</template>
			</bc-dropdown>
		</div>

		<div class="demo__row">
			<span class="demo__label">MultiSelect — кастомная вёрстка</span>
			<bc-multi-select
				class="field-md"
				v-model="richMulti"
				:options="richUsers"
				:option-key="getRichKey"
				:option-label="getRichLabel"
				placeholder="Команда"
			>
				<!-- #chip — выбранный элемент в шапке -->
				<template #chip="{ option, label, remove }">
					<span class="slot-chip">
						<span class="slot-avatar" :style="{ background: option.color }">{{ initial(label) }}</span>
						{{ label }}
						<button type="button" class="slot-chip-remove" @click.stop="remove">&times;</button>
					</span>
				</template>

				<!-- #option — строка списка с аватаром и подписью роли -->
				<template #option="{ option, label, selected }">
					<span class="slot-option-rich">
						<span class="slot-avatar" :style="{ background: option.color }">{{ initial(label) }}</span>
						<span class="flex-col">
							<span class="slot-option-name">{{ label }}</span>
							<span class="slot-option-role">{{ option.role }}</span>
						</span>
						<CheckIcon v-if="selected" class="slot-ic slot-ic--check" />
					</span>
				</template>

				<!-- #footer — низ панели -->
				<template #footer="{ count }">
					<div class="slot-footer">Выбрано: {{ count }}</div>
				</template>
			</bc-multi-select>
		</div>
	</div>
</template>

<style scoped>
	.demo__row {
		display: grid;
		grid-template-columns: 200px minmax(0, 420px);
		align-items: start;
		gap: 16px;
	}

	.demo__label {
		padding-top: 10px;
		font-size: .8rem;
		font-weight: 600;
		color: var(--grey-500);
	}

	.demo__set {
		display: flex;
		gap: 8px;
	}

	.demo__set--wrap {
		flex-wrap: wrap;
		align-items: center;
	}

	.slot-ic {
		width: 16px;
		height: 16px;
		flex-shrink: 0;
	}

	.slot-head,
	.slot-reset,
	.slot-option {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.slot-dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--color-primary-600);
		flex-shrink: 0;
	}

	.slot-avatar {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 22px;
		height: 22px;
		border-radius: 50%;
		color: #fff;
		font-size: .7rem;
		font-weight: 700;
		flex-shrink: 0;
	}

	.slot-chip {
		display: inline-flex;
		align-items: center;
		gap: 6px;
	}

	.slot-chip-remove {
		border: none;
		background: none;
		cursor: pointer;
		color: inherit;
		font-size: .9rem;
		line-height: 1;
		padding: 0 2px;
	}

	.slot-option-rich {
		display: flex;
		align-items: center;
		gap: 10px;
		width: 100%;
	}

	.slot-option-name {
		font-size: .875rem;
	}

	.slot-option-role {
		font-size: .75rem;
		color: var(--grey-500);
	}

	.slot-ic--check {
		margin-left: auto;
		color: var(--color-success);
	}

	.slot-footer {
		padding: 8px 14px;
		border-top: 1px solid var(--grey-100);
		font-size: .8125rem;
		color: var(--grey-500);
	}

	@media (max-width: 640px) {
		.demo__row {
			grid-template-columns: 1fr;
			gap: 6px;
		}
		.demo__label {
			padding-top: 0;
		}
	}
</style>
