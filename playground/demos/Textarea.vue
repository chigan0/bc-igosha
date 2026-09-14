<script setup lang="ts">
	import { ref } from 'vue';
	import { BcTextarea } from '@bibizyanki/bc-vue-ui';

	const comment = ref('');

	// С ошибкой — required без значения даёт внутреннюю ошибку по blur;
	// externalErrorMessage перебивает её, если бэк вернул свою.
	const withError = ref('');

	// Счётчик символов — рисуется сам, как только задан maxLen
	// (bc-textarea__counter в BcTextarea.vue), подсвечивается при превышении.
	const withCounter = ref('Комментарий покороче, чтобы было видно счётчик');

	// description (проп-текст) — рядом со счётчиком, в одном футере.
	// clearable — крестик в правом верхнем углу, стирает значение в null.
	const withDescription = ref('Можно и переопределить слотом #description');

	// disabled — настоящий нативный disabled (в отличие от readonly — не фокусируется,
	// не валидируется, крестик не показывается, даже если clearable).
	const disabled = ref('Текст недоступен для редактирования');
</script>

<template>
	<div class="flex-col gap-24">
		<bc-textarea v-model="comment" placeholder="Комментарий" :rows="4" />

		<bc-textarea
			v-model="withError"
			placeholder="Обязательное поле"
			:rows="4"
			required
			external-error-message="Заполните поле"
		/>

		<bc-textarea
			v-model="withCounter"
			placeholder="Комментарий"
			:rows="4"
			:max-len="60"
		/>

		<bc-textarea
			v-model="withDescription"
			placeholder="Комментарий"
			:rows="4"
			:max-len="80"
			description="Видно модераторам"
			clearable
		/>

		<bc-textarea
			v-model="disabled"
			placeholder="Комментарий"
			:rows="4"
			clearable
			disabled
		/>
	</div>
</template>
