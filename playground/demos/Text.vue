<script setup lang="ts">
	import { BcText } from '@bibizyanki/bc-vue-ui';

	const text = 'Этот текст специально длинный, чтобы показать обрезку. BcText считает лимит по символам и рисует кнопку-тоггл, только если реально не влезло.';
</script>

<template>
	<bc-text :text="text" :limit="60" />
</template>
