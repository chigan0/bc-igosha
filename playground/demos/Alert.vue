<script setup lang="ts">
	import { BcAlertContainer, useBcAlert } from '@bibizyanki/bc-vue-ui';

	const { success, error, warning, info } = useBcAlert();
</script>

<template>
	<div class="flex gap-12">
		<button class="btn btn-fill btn-accept" @click="success('Успешно сохранено')">
			Success
		</button>
		<button class="btn btn-fill btn-danger" @click="error('Не удалось сохранить', { subMessage: 'Проверьте соединение' })">
			Error
		</button>
		<button class="btn btn-fill btn-warning" @click="warning('Данные устарели', { duration: 8000 })">
			Warning
		</button>
		<button class="btn btn-fill btn-info" @click="info('Обновление доступно', { persistent: true })">
			Info (persistent)
		</button>
	</div>

	<!-- Один контейнер на всё приложение — обычно ставится в App.vue/bootstrap. -->
	<bc-alert-container />
</template>
