<script setup lang="ts">
	import { ref } from 'vue';
	import {
		EModalVariant,
		Modal, BcBtn,
		BcInput,
		BcDropdown,
		BcTooltip,
		type ModalExpose
	} from '@bibizyanki/bc-vue-ui';

	const sidebar = ref<ModalExpose>();
	const confirm = ref<ModalExpose>();

	const name   = ref('');
	const email  = ref('');
	const status = ref<string | null>(null);

	const statuses = [
		{ label: 'Активен',    value: 'active' },
		{ label: 'На паузе',   value: 'paused' },
		{ label: 'Заблокирован', value: 'blocked' },
	];
</script>

<template>
	<div class="flex-col gap-24">
		<div class="flex-col gap-4">
			<h3>Experiment</h3>
			<p class="color-secondary font-0d875">Sandbox для экспериментов</p>
		</div>

		<bc-btn class="btn-primary btn-sm" style="width: fit-content" @click="sidebar?.switchModal(true)">
			Открыть боковую панель
		</bc-btn>

		<!-- Sidebar -->
		<modal ref="sidebar" :variant="EModalVariant.CENTER_POPUP" class="sidebar-modal">
			<template #head>
				<h4>Редактировать пользователя</h4>
			</template>

			<div class="flex-col gap-16">
				<bc-input v-model="name"  label="Имя" placeholder="Введите имя" />
				<bc-input v-model="email" label="Email" placeholder="example@mail.com" />
				<bc-dropdown
					v-model="status"
					:options="statuses"
					option-label="label"
					option-value="value"
					label="Статус"
					placeholder="Выберите статус"
				/>
			</div>

			<template #footer>
				<div class="flex gap-8">
					<bc-btn class="btn-sm grow-1" @click="sidebar?.switchModal(false)">Отмена</bc-btn>
					<bc-btn class="btn-primary btn-sm grow-1" @click="confirm?.switchModal(true)">Сохранить</bc-btn>
				</div>
			</template>
		</modal>

		<!-- Confirm поверх sidebar -->
		<modal ref="confirm" :variant="EModalVariant.CENTER_POPUP">
			<template #head>
				<h4>Подтвердите действие</h4>
			</template>

			<p class="font-0d875 color-secondary">Вы уверены что хотите сохранить изменения?</p>

			<template #footer>
				<div class="flex gap-8">
					<bc-btn class="btn-sm grow-1" @click="confirm?.switchModal(false)">Назад</bc-btn>
					<bc-btn class="btn-primary btn-sm grow-1" @click="confirm?.switchModal(false); sidebar?.switchModal(false)">
						Подтвердить
					</bc-btn>
				</div>
			</template>
		</modal>

		<!-- Tooltip Demo -->
		<div class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>BcTooltip</h4>
				<p class="color-secondary font-0d875">deg: 0=вверх, 90=вправо, 180=вниз, 270=влево</p>
			</div>

			<div class="flex gap-32 align-center flex-wrap">
				<div class="flex-col gap-8 align-start">
					<p class="font-0d875 color-secondary">deg=0 (вверх)</p>
					<BcTooltip text="Подсказка сверху" :deg="0">
						<bc-btn class="btn-sm">Наведи</bc-btn>
					</BcTooltip>
				</div>

				<div class="flex-col gap-8 align-start">
					<p class="font-0d875 color-secondary">deg=90 (вправо)</p>
					<BcTooltip text="Подсказка справа" class="custom-tooltip-b" :deg="90" :gap="12">
						<bc-btn class="btn-sm">Наведи</bc-btn>
					</BcTooltip>
				</div>

				<div class="flex-col gap-8 align-start">
					<p class="font-0d875 color-secondary">deg=180 (вниз)</p>
					<BcTooltip text="Подсказка снизу" :deg="180">
						<bc-btn class="btn-sm">Наведи</bc-btn>
					</BcTooltip>
				</div>

				<div class="flex-col gap-8 align-start">
					<p class="font-0d875 color-secondary">deg=270 (влево)</p>
					<BcTooltip text="Подсказка слева" :deg="270">
						<bc-btn class="btn-sm">Наведи</bc-btn>
					</BcTooltip>
				</div>

				<div class="flex-col gap-8 align-start">
					<p class="font-0d875 color-secondary">deg=45 + delay=500ms</p>
					<BcTooltip text="Диагональ + задержка 500ms" :deg="45" :delay="500">
						<bc-btn class="btn-sm">Наведи</bc-btn>
					</BcTooltip>
				</div>

				<div class="flex-col gap-8 align-start">
					<p class="font-0d875 color-secondary">Кастомные CSS-переменные</p>
					<BcTooltip text="Кастомный стиль" :deg="0" class="custom-tooltip">
						<bc-btn class="btn-sm btn-primary">Наведи</bc-btn>
					</BcTooltip>
				</div>
			</div>
		</div>
	</div>
</template>

<style scoped>
	:global(.sidebar-modal) {
		--modal-container-gap: 20px;
		--modal-padding: 24px;
		--modal-max-width: 480px;
	}

	/* пример кастомизации через CSS-переменные */
	.custom-tooltip {
		--tooltip-bg: var(--color-brand-dark);
		--tooltip-radius: 12px;
		--tooltip-font-size: 0.8rem;
		--tooltip-gap: 12px;
		--tooltip-max-width: 500px
	}

	.custom-tooltip-b{
		--tooltip-bg: #ffffff;
		--tooltip-color: black;
		--tooltip-padding: 8px 16px;
		--tooltip-font-size: 12px;
		--tooltip-border: 1px solid #ddd;
		--tooltip-radius: 12px;
		--tooltip-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
		/* box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15); */
	}
</style>
