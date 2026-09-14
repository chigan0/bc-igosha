<script setup lang="ts">
	import { ref } from 'vue';
	import { BcTabs } from '@bibizyanki/bc-vue-ui';

	const active = ref('overview');

	const items = [
		{ key: 'overview', placeholder: 'Обзор' },
		{ key: 'settings', placeholder: 'Настройки' },
		{ key: 'members', placeholder: 'Участники' },
	];
</script>

<template>
	<bc-tabs v-model="active" :items="items" />
</template>
