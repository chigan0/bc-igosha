<script setup lang="ts">
	import { BcIconBtn } from '@bibizyanki/bc-vue-ui';
</script>

<template>
	<bc-icon-btn class="btn-danger">
		<template #icon><slot name="icon" /></template>
		<slot />
	</bc-icon-btn>
</template>
