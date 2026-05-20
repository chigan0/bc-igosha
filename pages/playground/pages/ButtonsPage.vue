<script setup lang="ts">
	import { ref } from 'vue';
	import { PlusIcon, TrashIcon, PencilIcon } from '@heroicons/vue/24/outline';
	import { BcBtn, BcDotsBtn } from '@/shared/ui';

	const loadingReplace = ref(false);
	const loadingInline = ref(false);
	const loadingInlineIcon = ref(false);

	const triggerReplace = () => { loadingReplace.value = true; setTimeout(() => loadingReplace.value = false, 2000); };
	const triggerInline = () => { loadingInline.value = true; setTimeout(() => loadingInline.value = false, 2000); };
	const triggerInlineIcon = () => { loadingInlineIcon.value = true; setTimeout(() => loadingInlineIcon.value = false, 2000); };
</script>

<template>
	<div class="flex-col gap-32">
		<!-- BcBtn -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>BcBtn</h4>
				<p class="color-secondary font-0d875">
					Базовая кнопка. Принимает <code>isNotAllowed</code> для блокировки.
					Стилизация через CSS-классы: <code>btn-primary</code>, <code>btn-sm</code>, <code>btn-md</code>.
				</p>
			</div>

			<div class="flex gap-12 flex-wrap">
				<bc-btn class="btn-primary btn-md">Primary</bc-btn>
				<bc-btn class="btn-md">Default</bc-btn>
				<bc-btn class="btn-primary btn-sm">Small</bc-btn>
				<bc-btn class="btn-primary btn-md" :is-not-allowed="true">Disabled</bc-btn>
			</div>
		</section>

		<!-- BcBtn + icon -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>BcBtn + иконка</h4>
				<p class="color-secondary font-0d875">
					Иконка внутри кнопки через утилитарные классы: <code>flex-y-center gap-8</code> + <code>icon size-18</code>.
				</p>
			</div>

			<div class="flex gap-12 flex-wrap items-center">
				<bc-btn class="btn-sm btn-primary flex-y-center gap-8">
					<plus-icon class="icon size-18"/>
					Добавить
				</bc-btn>

				<bc-btn class="btn-sm flex-y-center gap-8">
					Редактировать
					<pencil-icon class="icon size-18"/>
				</bc-btn>

				<bc-btn class="btn-sm flex-y-center gap-8" :is-not-allowed="true">
					<trash-icon class="icon size-18"/>
					Удалить
				</bc-btn>
			</div>
		</section>

		<!-- BcBtn loading: replace -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>BcBtn + loading (replace)</h4>
				<p class="color-secondary font-0d875">
					Режим по умолчанию — спиннер <b>вместо</b> контента. Нажми (2 сек).
				</p>
			</div>

			<div class="flex gap-12 flex-wrap items-center">
				<bc-btn
					class="btn-primary btn-md"
					:loading="loadingReplace"
					@click="triggerReplace"
				>
					Сохранить
				</bc-btn>
			</div>
		</section>

		<!-- BcBtn loading: inline -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>BcBtn + loading (inline)</h4>
				<p class="color-secondary font-0d875">
					Режим <code>loading-mode="inline"</code> — спиннер <b>рядом</b> с текстом. Нажми (2 сек).
				</p>
			</div>

			<div class="flex gap-12 flex-wrap items-center">
				<bc-btn
					class="btn-primary btn-md flex-y-center gap-8"
					:loading="loadingInline"
					loading-mode="inline"
					@click="triggerInline"
				>
					Сохранить
				</bc-btn>

				<bc-btn
					class="btn-sm btn-primary flex-y-center gap-8"
					:loading="loadingInlineIcon"
					loading-mode="inline"
					@click="triggerInlineIcon"
				>
					<plus-icon class="icon size-18"/>
					Создать
				</bc-btn>
			</div>
		</section>

		<!-- BcDotsBtn -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>BcDotsBtn</h4>
				<p class="color-secondary font-0d875">
					Кнопка "три точки" для контекстного меню. Стилизация через CSS-переменные:
					<code>--w</code>, <code>--h</code>, <code>--bg-cl</code>, <code>--dot-cl</code>.
				</p>
			</div>

			<div class="flex gap-16 items-center">
				<bc-dots-btn />
				<bc-dots-btn style="--bg-cl: var(--color-brand-dark); --dot-cl: #fff; --w: 32px; --h: 32px;" />
			</div>
		</section>
	</div>
</template>
