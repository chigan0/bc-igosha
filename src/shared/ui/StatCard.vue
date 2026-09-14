<script setup lang="ts">
	import type { Component } from 'vue';

	defineProps<{
		value: number;
		label: string;
		icon:  Component;
		color: string;
	}>();
</script>

<template>
	<div class="stat-card flex-col gap-12 p-20 br-12">
		<div class="flex-between-y-center">
			<span class="font-2 font-700 line-h-p100" :style="{ color }">{{ value }}</span>
			<component :is="icon" class="stat-icon" :style="{ color }" />
		</div>
		<div class="stat-bar" :style="{ backgroundColor: color }" />
		<span class="font-0d75 sub-text--500">{{ label }}</span>
	</div>
</template>

<style scoped>
	.stat-card {
		border: 1px solid var(--grey-50);
		background: var(--color-white);
		min-width: 180px;
		flex: 1;
	}

	.stat-icon {
		width: 24px;
		height: 24px;
		opacity: 0.55;
	}

	.stat-bar {
		width: 32px;
		height: 3px;
		border-radius: 2px;
	}
</style>
