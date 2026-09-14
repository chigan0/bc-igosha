<script setup lang="ts">
	import { ref } from 'vue';
	import { BcToggle } from '@bibizyanki/bc-vue-ui';

	const enabled = ref(false);
</script>

<template>
	<bc-toggle v-model="enabled" label="Уведомления" />
</template>
