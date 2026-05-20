<script setup lang="ts">
	import { Breadcrumbs } from '@/shared/ui';
</script>

<template>
	<breadcrumbs description="Интерактивная документация компонентов UI Kit"></breadcrumbs>

	<div class="playground content-block container-padding flex-col gap-32">
		<router-view />
	</div>
</template>

<style scoped>
	.playground {
		min-height: 60vh;
	}
</style>
