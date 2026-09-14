<script setup lang="ts">
	import { useI18n } from 'vue-i18n';
	import { BcBtn, Modal, EModalVariant, type ModalExpose } from '@bibizyanki/bc-vue-ui';
	import { onMounted, ref, watch } from 'vue';
	import type { CallbackWithArgs, ConfirmDelOptions } from './types';

	const { t } = useI18n();

	const entityTitle = ref<string>("Без названия");
	const modalRef = ref<ModalExpose | null>(null);
	const modalState = ref<boolean | null>(null);

	// ==============================================================================
	//							Methods 
	// ==============================================================================

	let cb: CallbackWithArgs | null = null;
	let cbArgs: unknown[] = [];

	const restoreCd = () => {
		cb = null;
		cbArgs = [];
	}
 
	const confirmDel = (options: ConfirmDelOptions) => {
		const {
			title = null,
			autoClose = false,
			callback,
			args = []
		} = options;

		if (!modalRef.value) return;
		if (title) entityTitle.value = title; 

		cb = () => {
			callback(...args);
			
			if (autoClose) {
				modalRef.value?.switchModal(false);
			}
			
			restoreCd();
		};

		cbArgs = args;
		modalRef.value.switchModal(true);
	};

	const endConfirm = (state: boolean) => {
		if (state && typeof cb === 'function') {
			cb(...cbArgs);
			modalRef.value?.switchModal(false);
			return
		}
		restoreCd();
		modalRef.value?.switchModal(false);
	}

	onMounted(restoreCd)

	defineExpose({
		confirmDel
	})
</script>

<template>
	<modal
		:variant="EModalVariant.CENTER_POPUP"
		ref="modalRef"
		style="--bc-center-popup-w: 420px"
		@close:trigger="endConfirm(false)"
	>
		<template #head>
			<div class="flex-col gap-8">
				<h3>{{ t('shared.deleteRecord') }}</h3>
				<span class="font-0d875 confirm-del__subtitle">
					{{ t('shared.deleteRecordSub') }}
				</span>
			</div>
		</template>

		<template #default>
			<div class="grow-1 flex-center text-center confirm-del__text-block">
				<i18n-t keypath="shared.deleteRecordMsg" tag="p" class="font-1d15 confirm-del__text">
					<template #name>
						<span class="confirm-del__entity font-900">{{ entityTitle }}</span>
					</template>
				</i18n-t>
			</div>
		</template>

		<template #footer>
			<div class="py-4 flex-y-center gap-12">
				<bc-btn class="confirm-del__btn btn-md w-100" @click="endConfirm(true)">{{ t('common.delete') }}</bc-btn>
				<bc-btn class="btn-outline-secondary btn-md w-100" @click="endConfirm(false)">{{ t('common.cancel') }}</bc-btn>
			</div>
		</template>
	</modal>
</template>

<style scoped>
	.confirm-del__subtitle {
		color: var(--grey-500);
	}

	.confirm-del__btn {
		background: var(--color-danger, #DC2626);
		color: #fff;
		border: 1px solid var(--color-danger, #DC2626);
	}

	.confirm-del__btn:hover {
		background: transparent;
		color: var(--color-danger, #DC2626);
	}

	.confirm-del__text-block{
		line-height: 130%;
		min-height: 80px;
		overflow: visible;
	}

	.confirm-del__entity {
		display: block;
		color: var(--color-danger, #DC2626);
	}
</style>