<script setup lang="ts">
	import { InformationCircleIcon } from '@heroicons/vue/24/outline';
	import { BcTooltip } from '@bibizyanki/bc-vue-ui';

	defineProps<{
		text: string;
	}>();
</script>

<template>
	<bc-tooltip :text="text">
		<information-circle-icon class="icon size-16 info-tooltip__icon" />
	</bc-tooltip>
</template>

<style scoped>
	.info-tooltip__icon {
		color: #6B7280;
		cursor: default;
		transition: color 0.15s;
	}

	.info-tooltip__icon:hover {
		color: #374151;
	}
</style>
