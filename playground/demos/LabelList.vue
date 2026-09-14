<script setup lang="ts">
	import { BcLabelList } from '@bibizyanki/bc-vue-ui';
	import type { LabelListField } from '@bibizyanki/bc-vue-ui';

	const fields: LabelListField[] = [
		{ label: 'ФИО', value: 'Алексей Иванов' },
		{ label: 'ИИН', value: '900101300123', copy: true },
		{ label: 'Активен', value: true },
		{ label: 'Комментарий', value: null },
		{
			label: 'Ссылка на профиль',
			value: 'bc-igosha.dev/users/1',
			link: 'https://bc-igosha.dev/users/1',
			blank: true,
		},
		{
			label: 'Контакты',
			children: [
				{ label: 'Email', value: 'ivanov@example.com', copy: true },
				{ label: 'Телефон', value: '+7 700 000 00 00', info: 'Основной номер' },
			],
		},
	];
</script>

<template>
	<bc-label-list :fields="fields" storage-key="ui-kit-demo" />
</template>
