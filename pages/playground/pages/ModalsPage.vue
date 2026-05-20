<script setup lang="ts">
	import { ref } from 'vue';
	import { Modal, BcBtn, type ModalExpose } from '@/shared/ui';
	import { EModalVariant } from '@bibizyanki/bc-vue-ui';

	const centerRef = ref<ModalExpose>();
	const bottomRef = ref<ModalExpose>();
	const leftRef = ref<ModalExpose>();
	const rightRef = ref<ModalExpose>();
</script>
 
<template>
	<div class="flex-col gap-32">
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>Modal</h4>
				<p class="color-secondary font-0d875">
					4 варианта отображения через проп <code>variant</code>:
					center-popup, bottom-slide, left-slide, right-slide.
					Слоты: <code>#head</code>, <code>default</code>, <code>#footer</code>.
					Закрытие: ESC, клик по overlay, программно через <code>switchModal(false)</code>.
				</p>
			</div>

			<div class="flex gap-12 flex-wrap">
				<bc-btn class="btn-primary btn-sm" @click="centerRef?.switchModal(true)">Center Popup</bc-btn>
				<bc-btn class="btn-sm" @click="bottomRef?.switchModal(true)">Bottom Slide</bc-btn>
				<bc-btn class="btn-sm" @click="leftRef?.switchModal(true)">Left Slide</bc-btn>
				<bc-btn class="btn-sm" @click="rightRef?.switchModal(true)">Right Slide</bc-btn>
			</div>
		</section>

		<!-- Center -->
		<modal ref="centerRef" :variant="EModalVariant.CENTER_POPUP">
			<template #head>
				<h4>Center Popup</h4>
			</template>
			<p class="font-0d875">Контент модалки. Закройте кликом по overlay, ESC или кнопкой.</p>
			<template #footer>
				<bc-btn class="btn-primary btn-sm w-100" @click="centerRef?.switchModal(false)">Закрыть</bc-btn>
			</template>
		</modal>

		<!-- Bottom -->
		<modal ref="bottomRef" :variant="EModalVariant.BOTTOM_SLIDE">
			<template #head>
				<h4>Bottom Slide</h4>
			</template>
			<p class="font-0d875">Модалка снизу. Удобна для мобильных интерфейсов и форм.</p>
			<template #footer>
				<bc-btn class="btn-primary btn-sm w-100" @click="bottomRef?.switchModal(false)">Закрыть</bc-btn>
			</template>
		</modal>

		<!-- Left -->
		<modal ref="leftRef" :variant="EModalVariant.LEFT_SLIDE">
			<template #head>
				<h4>Left Slide</h4>
			</template>
			<p class="font-0d875">Панель слева. Подходит для фильтров и навигации.</p>
		</modal>

		<!-- Right -->
		<modal ref="rightRef" :variant="EModalVariant.RIGHT_SLIDE">
			<template #head>
				<h4>Right Slide</h4>
			</template>
			<p class="font-0d875">Панель справа. Подходит для деталей и редактирования.</p>
		</modal>
	</div>
</template>
