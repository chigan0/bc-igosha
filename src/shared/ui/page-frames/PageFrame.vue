<script setup lang="ts">
	import { computed, useSlots, watch } from 'vue';
	import { BcScrollObserver } from '@bibizyanki/bc-vue-ui';
	import { Breadcrumbs } from '..';
	import { useSecondaryTab } from '@core/shared';
	import type { PageFrameProps } from '../types';

	const props = withDefaults(defineProps<PageFrameProps>(), {
		enableBreadcrumbs: false,
		breadcrumbsParams: null
	})

	defineOptions({ inheritAttrs: false });

	const emit = defineEmits<{ (e: 'secondary-tab-change', key: string): void }>();

	const slots = useSlots();
	const showHeader = computed(() => !!slots.header || props.enableBreadcrumbs);

	// Шорткат над useSecondaryTab() — не обязателен: страница может дёрнуть
	// композабл напрямую вместо подписки на этот emit. tabTick, а не activeTab —
	// иначе повторный клик на уже активный таб не даст сигнала (ref не меняется).
	const { activeTab, tabTick } = useSecondaryTab();
	watch(tabTick, () => {
		if (activeTab.value != null) emit('secondary-tab-change', activeTab.value);
	});
</script>

<template>
	<div class="page-frame">
		<bc-scroll-observer
			v-if="showHeader"
			class="page-frame__header container-padding"
			scroll-target=".page-frame__body"
			:trigger-offset="25"
			active-class="page-frame__header--compact"
		>
			<slot name="header">
				<breadcrumbs 
					v-bind="breadcrumbsParams" 
					v-if="enableBreadcrumbs"
				/>
			</slot>
		</bc-scroll-observer>

		<div class="page-frame__body container-padding" v-bind="$attrs">
			<slot />
		</div>
	</div>
</template>

<style scoped>
	.page-frame {
		display: flex;
		flex-direction: column;
		height: 100%;
	}

	.page-frame__header {
		position: sticky;
		top: 0;
		left: 0;
		background-color: var(--color-white);
		align-items: center;
		z-index: 100;
		transition: box-shadow .3s;
		flex-shrink: 0;
		border-bottom: 1px solid var(--grey-25); 
	}

	.page-frame__header--compact {
		box-shadow: 0 4px 50px #0000001a;
	}

	.page-frame__body {
		flex: 1;
		min-height: 0;
		overflow: auto;
		animation: page-body-in 0.352s ease both;
		max-width: var(--pf-max-w, unset);
		/* max-width: 1920px; */
	}

	@keyframes page-body-in {
		from { opacity: 0; transform: translateY(0); }
		to   { opacity: 1; transform: translateY(0); }
	}
</style>
