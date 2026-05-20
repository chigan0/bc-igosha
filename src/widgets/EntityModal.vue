<script lang="ts" setup>
	import { ref, computed, toRaw } from 'vue';
	import { useI18n } from 'vue-i18n';
	import { BcBtn } from '@bibizyanki/bc-vue-ui';
	import { Modal, type ModalExpose } from '@bibizyanki/bc-vue-ui';
	import { useEntityAction } from '@core/shared';
	import type { EntityModalProps, EntityModalExpose, EntityModalEmit } from './types';

	const { t } = useI18n();

	// =============================================================================
	//	Props & Refs
	// =============================================================================
	const emit = defineEmits<EntityModalEmit>();	
	const props = withDefaults(defineProps<EntityModalProps<any>>(), {
		isLoading: false
	}) 
	
	const modalRef = ref<ModalExpose | null>(null);
	const changeMode = ref<boolean>(false);
	const selected = ref<any | null>(null);
	const error = ref<string>("");
	const errorState = ref<boolean>(false);

	// ==============================================================================
	//	Computed 
	// ==============================================================================

	const normalizeItems = computed(() =>
		Array.isArray(props.items) ? props.items : [props.items]
	);

	const modeItems = computed(() => {
		return changeMode.value && selected.value
			? [selected.value]
			: normalizeItems.value;
	});

	const setError = (state: boolean, errorMsg: string, authoHideMs: number = 0) => {
		error.value = errorMsg;
		errorState.value = state

		if (authoHideMs > 0)
			setTimeout(setError, authoHideMs, false, "", 0)
	}

	// ==============================================================================
	//	Hooks && Methods  
	// ==============================================================================

	const { addItem, removeItem, isArray } = useEntityAction(
		ref(props.items),
		props.default
	);

	const save = () => {
		const payload = {
			data: modeItems.value,
			controls: {
				close,
				setError
			}
		};

		changeMode.value
			? emit("entity-change", payload)
			: emit("entity-create", payload);
	};

	const open = () => {
		if (!props.items || !props.default)
			return 

		selected.value = null;
		changeMode.value = false;
		modalRef.value?.switchModal(true);
	};

	const edit = (data: any) => {
		selected.value = structuredClone(toRaw(data));
		changeMode.value = true;
		modalRef.value?.switchModal(true);
	};

	const close = () => {
		changeMode.value = false;
		modalRef.value?.switchModal(false);
	};

	// ==============================================================================
	//	Expose  
	// ==============================================================================

	defineExpose<EntityModalExpose>({
		open,
		edit
	});
</script>

<template>
	<modal ref="modalRef" @close:trigger="close">
		<template #head>
			<div class="flex-col gap-16">
				<div class="flex-col gap-6">
					<h3>{{ changeMode ? t('shared.entityEditing') : t('shared.entityAdding') }}</h3>
					<span class="font-0d875 color-secondary">
						{{ t('shared.entityRequiredHint') }}
					</span>
				</div>

				<transition>
					<div class="entity-error-block" v-show="errorState">
						<p class="font-0d875 color-red" v-text="error"></p>
					</div>
				</transition>
			</div>
		</template>

		<div class="flex-col gap-24">
			<transition-group name="list" tag="ul" class="flex-col gap-24">
				<li v-for="(item, index) in modeItems" :key="index">
					<slot 
						name="item" 
						:item="item" 
						:index="index" 
						:changeMode="changeMode"
						:remove="() => removeItem(index)" 
					/>
				</li>
			</transition-group>

			<div class="flex justify-end" v-if="!changeMode && isArray ">
				<bc-btn @click="addItem" :is-not-allowed="isLoading">
					{{ t('shared.entityAdd') }}
				</bc-btn>
			</div>
		</div>

		<template #footer>
			<div class="py-4" @click="save">
				<bc-btn class="w-100 btn-primary" :is-not-allowed="isLoading">{{ t('common.save') }}</bc-btn>
			</div>
		</template>
	</modal>
</template>