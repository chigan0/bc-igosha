<script setup lang="ts">
	import { ref } from 'vue';
	import { BcBooleanIndicator, StatusDot, BcEmptyPlaceholder, Skeleton } from '@/shared/ui';

	const isLoading = ref(true);

	setTimeout(() => { isLoading.value = false; }, 3000);
</script>

<template>
	<div class="flex-col gap-32">
		<!-- BcBooleanIndicator -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>BcBooleanIndicator</h4>
				<p class="color-secondary font-0d875">
					Визуальный индикатор true/false. Принимает <code>value</code> типа boolean, string
					("true"/"false", "yes"/"no", "да"/"нет") или number (0 = false).
				</p>
			</div>

			<div class="flex gap-16 items-center">
				<div class="flex-col gap-4 items-center">
					<bc-boolean-indicator :value="true" />
					<span class="font-0d75">true</span>
				</div>
				<div class="flex-col gap-4 items-center">
					<bc-boolean-indicator :value="false" />
					<span class="font-0d75">false</span>
				</div>
				<div class="flex-col gap-4 items-center">
					<bc-boolean-indicator value="да" />
					<span class="font-0d75">"да"</span>
				</div>
				<div class="flex-col gap-4 items-center">
					<bc-boolean-indicator :value="0" />
					<span class="font-0d75">0</span>
				</div>
			</div>
		</section>

		<!-- StatusDot -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>StatusDot</h4>
				<p class="color-secondary font-0d875">
					Точка-индикатор с текстом. Пропсы: <code>status</code> (boolean),
					<code>tPlaceholder</code> (текст для true), <code>fPlaceholder</code> (текст для false).
				</p>
			</div>

			<div class="flex gap-24">
				<status-dot :status="true" t-placeholder="Онлайн" f-placeholder="Оффлайн" />
				<status-dot :status="false" t-placeholder="Онлайн" f-placeholder="Оффлайн" />
			</div>
		</section>

		<!-- Skeleton -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>Skeleton</h4>
				<p class="color-secondary font-0d875">
					Скелетон-лоадер. Оборачивает контент и показывает shimmer-анимацию пока <code>isLoading: true</code>.
					Проп <code>delay</code> задаёт задержку перед показом (мс).
					Компонент ниже загрузится через 3 секунды.
				</p>
			</div>

			<div class="flex gap-16" style="max-width: 400px;">
				<skeleton :is-loading="isLoading" style="width: 100%; height: 40px; border-radius: 8px;">
					<p class="font-0d875">Контент загружен!</p>
				</skeleton>
			</div>
		</section>

		<!-- BcEmptyPlaceholder -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>BcEmptyPlaceholder</h4>
				<p class="color-secondary font-0d875">
					Заглушка для пустых состояний. Пропсы: <code>illustration</code> (URL картинки),
					<code>title</code>, <code>subtitle</code>, <code>illustrationWidth</code>, <code>gap</code>.
				</p>
			</div>

			<bc-empty-placeholder
				title="Здесь пока ничего нет"
				subtitle="Добавьте первую запись, чтобы начать работу"
				:illustration-width="200"
			/>
		</section>
	</div>
</template>
