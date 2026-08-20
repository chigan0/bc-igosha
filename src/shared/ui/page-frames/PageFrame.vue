<script setup lang="ts">
	import { BcScrollObserver } from '@bibizyanki/bc-vue-ui';
</script>

<template>
	<div class="page-frame">
		<bc-scroll-observer
			v-if="$slots.header"
			class="page-frame__header container-padding"
			scroll-target=".page-frame__body"
			:trigger-offset="25"
			active-class="page-frame__header--compact"
		>
			<slot name="header" />
		</bc-scroll-observer>

		<div class="page-frame__body container-padding">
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
		border-bottom: 1px solid var(--gray-25);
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
