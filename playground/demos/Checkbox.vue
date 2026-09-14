<script setup lang="ts">
	import { ref } from 'vue';
	import { BcCheckbox } from '@bibizyanki/bc-vue-ui';

	const checked = ref(false);
</script>

<template>
	<bc-checkbox v-model="checked" label="Согласен с условиями" />
</template>
