<script setup lang="ts">
	import { ref } from 'vue';
	import { BcAccordion, BcAccordionItem } from '@bibizyanki/bc-vue-ui';

	// single-режим (по умолчанию) — открытие одного пункта закрывает остальные.
	const openFaq = ref<string | null>('q1');

	// multiple — несколько пунктов сразу, modelValue тут уже string[].
	const openMulti = ref<string[]>(['a']);

	// disabled на всём BcAccordion — пункт открыт изначально и остаётся видимым,
	// но свернуть/развернуть уже нельзя (клики глушатся и в toggle(), и pointer-events).
	const openDisabled = ref<string | null>('q1');
</script>

<template>
	<div class="flex-col gap-32">
		<bc-accordion v-model="openFaq">
			<bc-accordion-item value="q1">
				<template #header>Что делать, если не могу присутствовать на встрече для получения ключей?</template>
				<p>Свяжитесь с менеджером заранее — встречу перенесут на удобную дату либо ключи передадут доверенному лицу по доверенности.</p>
			</bc-accordion-item>

			<bc-accordion-item value="q2">
				<template #header>Как узнать дату получения ключей?</template>
				<p>Дата приходит уведомлением в личный кабинет и на почту, как только дом сдан в эксплуатацию.</p>
			</bc-accordion-item>

			<bc-accordion-item value="q3" disabled>
				<template #header>Как отслеживать платежи по рассрочке (недоступно)</template>
				<p>Этот раздел скоро появится.</p>
			</bc-accordion-item>
		</bc-accordion>

		<!-- multiple — можно раскрыть сразу несколько -->
		<bc-accordion v-model="openMulti" multiple>
			<bc-accordion-item value="a" title="Пункт А (заголовок через title, без слота)">
				<p>Контент пункта А.</p>
			</bc-accordion-item>
			<bc-accordion-item value="b" title="Пункт Б">
				<p>Контент пункта Б.</p>
			</bc-accordion-item>
		</bc-accordion>

		<!-- disabled на самом BcAccordion — глушит весь блок разом, не только один пункт -->
		<bc-accordion v-model="openDisabled" disabled>
			<bc-accordion-item value="q1">
				<template #header>Раздел временно недоступен</template>
				<p>Этот контент не раскрыть, пока весь аккордеон в disabled.</p>
			</bc-accordion-item>
		</bc-accordion>
	</div>
</template>
