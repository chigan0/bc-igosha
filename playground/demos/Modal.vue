<script setup lang="ts">
	import { ref } from 'vue';
	import { Modal, BcBtn, EModalVariant  } from '@bibizyanki/bc-vue-ui';

	const open = ref(false);
</script>

<template>
	<bc-btn @click="open = true">Открыть модалку</bc-btn>

	<modal v-model="open" :variant="EModalVariant.RIGHT_SLIDE" >
		<template #head>
			<h1>Text title text text text text</h1>
		</template>
		
		<p>Содержимое модалки.</p>

		<template #footer>
			<bc-btn @click="open = false">Готово</bc-btn>
		</template>
	</modal>
</template>
