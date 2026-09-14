<script setup lang="ts">
	import { ref } from 'vue';
	import { Skeleton, BcBtn } from '@bibizyanki/bc-vue-ui';

	const loading = ref(true);
</script>

<template>
	<div class="flex-col gap-12">
		<bc-btn class="btn btn-outline" @click="loading = !loading">Toggle loading</bc-btn>
		<skeleton :is-loading="loading" width="220px" height="20px" />
	</div>
</template>
