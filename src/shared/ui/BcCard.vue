<script setup lang="ts">
</script>

<template>
	<div class="bc-card">
		<slot />
	</div>
</template>

<style scoped>
	.bc-card {
		background: #fff;
		border-radius: 14px;
		/* box-shadow: 0 1px 4px 0 rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04); */
		padding: 12px;
		border: 1px solid var(--Grey-200, #E5E7EB)
	}
</style>
