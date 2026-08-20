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
		/* box-shadow: 0 1px 4px 0 rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04); */
		padding: var(--bc-card-padding, 20px);
		border-radius: var(--bc-card-br, 16px);
		border: var(--bc-card-b, 1px solid var(--Grey-200, rgba(229, 231, 235, 1)));
	}
</style>
