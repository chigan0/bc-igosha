<script lang="ts" setup>
	import { ref } from 'vue';
	import { useI18n } from 'vue-i18n';
	import { Skeleton } from '@bibizyanki/bc-vue-ui';
	import type { EntityProps } from './types';

	const { t } = useI18n();
	const pending = ref<boolean>(false);
	const props = withDefaults(defineProps<EntityProps>(), {
		isDeletable: true,
		isEditable: true,
		defaultPlaceholder: undefined,
	})
</script>

<template>
	<div class="area entity flex-col gap-10">
		<slot name="head" :item="items" :title="title">
			<skeleton tag="h5" class="font-1d125 font-500" :is-loading="pending">
				{{ title }}
			</skeleton>
		</slot>

		<div>
			<div v-for="(value, attr) in items " :key="`entity-item__${attr}`">
				<div v-if="props.params[String(attr)] && !props.params[String(attr)]?.ignore">
					<div class="entity__row flex-y-center gap-12">
						<slot name="item" :key="attr" :value="value" :placeholder="props.params[attr].placeholder">
							<div> <p v-text="props.params[attr].placeholder"></p> </div>
							<div> <p v-text="value || defaultPlaceholder || t('shared.entityNotSpecified')" class="grow-1 color-secondary"></p> </div>
						</slot>
					</div>
				</div>
			</div>
		</div>

		<div class="flex align-stretch gap-8">
			<slot name="actions"/>
		</div>
	</div>
</template>

<style>
	.entity__row{
		padding: 6px 0;
	}


	.entity__row > div:first-child{
		flex: 1 1 45%;
		color: #47484E;
	}

	.entity__row > div:last-child{
		flex: 1 1 45%;
	}

	.entity__row-btn{
		font-size: 1rem;
		border-color: var(--color-primary-600);
		/* color: var(--color-primary-600); */
	}
</style>