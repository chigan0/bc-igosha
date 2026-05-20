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
	<!-- @update:model-value="endConfirm" -->
	<modal :variant="EModalVariant.RIGHT_SLIDE" ref="modalRef" @close:trigger="endConfirm(false)">
		<template #head>
			<div class="flex-col gap-4">
				<h3>{{ t('shared.deleteRecord') }}</h3>
				<span class="font-0d875 color-primary-muted">
					{{ t('shared.deleteRecordSub') }}
				</span>
			</div>
		</template>

		<template #default>
			<div class="grow-1 flex-center text-center">
				<p class="font-1d15">
					{{ t('shared.deleteRecordMsg', { name: entityTitle }) }}
				</p>
			</div>
		</template>

		<template #footer> 
			<div class="py-4 flex-y-center gap-12">
				<bc-btn class="bg-red color-white brc-red w-100" @click="endConfirm(true)">{{ t('common.delete') }}</bc-btn>
				<bc-btn class="w-100" @click="endConfirm(false)">{{ t('common.cancel') }}</bc-btn>
			</div>
		</template>
	</modal>
</template>