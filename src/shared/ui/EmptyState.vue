<script setup lang="ts">
	withDefaults(defineProps<{
		title:     string
		subtitle?: string
	}>(), {
		subtitle: undefined,
	});
</script>

<template>
	<div class="empty-state w-100 flex-column-center gap-10 text-center">
		<div class="empty-state__icon-wrap flex-center">
			<div class="icon size-26">
				<slot name="icon" />
			</div>
		</div>
		<p class="empty-state__title">{{ title }}</p>
		<p v-if="subtitle" class="empty-state__subtitle">{{ subtitle }}</p>
	</div>
</template>

<style scoped>
	.empty-state {
		text-align: center;
	}

	.empty-state__icon-wrap {
		width: 52px;
		height: 52px;
		border-radius: 14px;
		background: #f3f4f6;
		margin-bottom: 2px;
		color: #9ca3af;
	}

	.empty-state__title {
		margin: 0;
		font-size: 13px;
		font-weight: 600;
		color: #374151;
	}

	.empty-state__subtitle {
		margin: 0;
		font-size: 12px;
		color: #9ca3af;
		line-height: 1.5;
	}
</style>
