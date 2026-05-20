<script setup lang="ts">
	import { ref } from 'vue';
	import { BcBtn } from '@/shared/ui';
	import { BcConfirmModal, type BcConfirmModalExpose } from '@bibizyanki/bc-vue-ui';

	const dangerRef = ref<BcConfirmModalExpose>();
	const warningRef = ref<BcConfirmModalExpose>();
	const defaultRef = ref<BcConfirmModalExpose>();
	const asyncRef = ref<BcConfirmModalExpose>();
	const customRef = ref<BcConfirmModalExpose>();

	const lastAction = ref('');

	const onSimpleConfirm = (done: () => void) => {
		lastAction.value = 'Confirmed (danger)';
		done();
	};

	const onWarningConfirm = (done: () => void) => {
		lastAction.value = 'Confirmed (warning)';
		done();
	};

	const onDefaultConfirm = (done: () => void) => {
		lastAction.value = 'Confirmed (default)';
		done();
	};

	const onAsyncConfirm = (done: () => void, fail: () => void) => {
		lastAction.value = 'Loading...';
		setTimeout(() => {
			const success = Math.random() > 0.3;
			if (success) {
				lastAction.value = 'Async confirm success!';
				done();
			} else {
				lastAction.value = 'Async confirm failed — modal stays open';
				fail();
			}
		}, 1500);
	};
</script>

<template>
	<div class="flex-col gap-32">
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>BcConfirmModal</h4>
				<p class="color-secondary font-0d875">
					Модалка подтверждения действия. Пропы: <code>title</code>, <code>message</code>,
					<code>confirmText</code>, <code>cancelText</code>, <code>variant</code> (danger | warning | default),
					<code>maxWidth</code>. Emit <code>confirm(done, fail)</code> — вызвать <code>done()</code> для закрытия
					или <code>fail()</code> чтобы оставить открытой.
				</p>
			</div>

			<div v-if="lastAction" class="font-0d875">
				Последнее действие: <strong>{{ lastAction }}</strong>
			</div>
		</section> 

		<!-- Variants -->
		<section class="flex-col gap-16">
			<h5>Variants</h5>
			<div class="flex gap-12 flex-wrap">
				<bc-btn class="btn-sm" style="background:#DC2626;color:#fff" @click="dangerRef?.open()">
					Danger
				</bc-btn>
				<bc-btn class="btn-sm" style="background:#D97706;color:#fff" @click="warningRef?.open()">
					Warning
				</bc-btn>
				<bc-btn class="btn-sm btn-primary" @click="defaultRef?.open()">
					Default
				</bc-btn>
			</div>
		</section>

		<!-- Async -->
		<section class="flex-col gap-16">
			<h5>Async confirm (70% success)</h5>
			<bc-btn class="btn-sm btn-outline" @click="asyncRef?.open()">
				Async action
			</bc-btn>
		</section>

		<!-- Custom slot content -->
		<section class="flex-col gap-16">
			<h5>Custom slot content</h5>
			<bc-btn class="btn-sm btn-outline" @click="customRef?.open()">
				With slot
			</bc-btn>
		</section>

		<!-- Modals -->
		<bc-confirm-modal
			ref="dangerRef"
			variant="danger"
			title="Удалить запись?"
			message="Это действие нельзя отменить. Запись будет удалена навсегда."
			confirm-text="Удалить"
			@confirm="onSimpleConfirm"
			@cancel="lastAction = 'Cancelled (danger)'"
		/>

		<bc-confirm-modal
			ref="warningRef"
			variant="warning"
			title="Сбросить изменения?"
			message="Все несохранённые изменения будут потеряны."
			confirm-text="Сбросить"
			cancel-text="Не надо"
			@confirm="onWarningConfirm"
			@cancel="lastAction = 'Cancelled (warning)'"
		/>

		<bc-confirm-modal
			ref="defaultRef"
			variant="default"
			title="Подтвердить действие"
			message="Вы уверены, что хотите продолжить?"
			@confirm="onDefaultConfirm"
			@cancel="lastAction = 'Cancelled (default)'"
		/>

		<bc-confirm-modal
			ref="asyncRef"
			variant="danger"
			title="Удалить пользователя?"
			message="Имитация асинхронного запроса (1.5 сек). 70% шанс успеха."
			confirm-text="Удалить"
			@confirm="onAsyncConfirm"
			@cancel="lastAction = 'Cancelled (async)'"
		/>

		<bc-confirm-modal
			ref="customRef"
			variant="warning"
			confirm-text="Понятно"
			@confirm="(done: () => void) => { lastAction = 'Custom confirmed'; done(); }"
			@cancel="lastAction = 'Custom cancelled'"
		>
			<template #title>Кастомный заголовок через слот</template>
			<div class="flex-col gap-8">
				<p>Кастомный контент через default slot.</p>
				<p class="color-secondary font-0d75">Можно вставить любую разметку.</p>
			</div>
		</bc-confirm-modal>
	</div>
</template>
