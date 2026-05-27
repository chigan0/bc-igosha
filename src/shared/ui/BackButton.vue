<script setup lang="ts">
	defineProps<{ label?: string }>();
	defineEmits<{ click: [] }>();
</script>

<template>
	<button class="back-btn flex-y-center gap-6 font-0d875 font-500" @click="$emit('click')">
		← {{ label ?? 'Назад' }}
	</button>
</template>

<style scoped>
	.back-btn {
		background: none;
		border: none;
		cursor: pointer;
		color: #6B7280;
		padding: 0;
		transition: color 0.15s;
	}
	.back-btn:hover { color: #111827; }
</style>
