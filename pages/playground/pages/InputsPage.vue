<script setup lang="ts">
	import { ref } from 'vue';
	import { BcInput, BcCheckbox, BcDropdown, BcTextarea } from '@/shared/ui';

	const text = ref('');
	const email = ref('');
	const readonly = ref('Только для чтения');
	const withError = ref('');
	const password = ref('');

	const textareaBasic    = ref('');
	const textareaRequired = ref<string | null>(null);
	const textareaMaxLen   = ref<string | null>(null);
	const textareaError    = ref<string | null>(null);

	const agree = ref(false);
	const selectedFruits = ref<string[]>([]);

	const dropdownValue = ref<string | null>(null);
	const dropdownOptions = [
		{ key: 'bug', placeholder: 'Баг' },
		{ key: 'feature', placeholder: 'Фича' },
		{ key: 'question', placeholder: 'Вопрос' },
	];
</script>

<template>
	<div class="flex-col gap-32">
		<!-- BcInput -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>BcInput</h4>
				<p class="color-secondary font-0d875">
					Инпут с плавающим label и встроенной валидацией. Пропсы: <code>required</code>,
					<code>email</code>, <code>minLen</code>, <code>maxLen</code>, <code>equalLength</code>.
					Метод <code>validate()</code> доступен через ref.
				</p>
			</div>

			<div class="flex-col gap-16" style="max-width: 400px;">
				<bc-input v-model="text" placeholder="Обычный текст" />
				<bc-input v-model="email" placeholder="Email" email required />
				<bc-input v-model="password" placeholder="Пароль (мин. 6 символов)" type="password" :min-len="6" required />
				<bc-input v-model="readonly" placeholder="Readonly" :readonly="true" />
				<bc-input v-model="withError" placeholder="С внешней ошибкой" external-error-message="Пользователь с таким email уже существует" />
			</div>
		</section>

		<!-- BcTextarea -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>BcTextarea</h4>
				<p class="color-secondary font-0d875">
					Текстовое поле с плавающим label, счётчиком символов и встроенной валидацией.
					Пропсы: <code>required</code>, <code>minLen</code>, <code>maxLen</code>, <code>rows</code>.
				</p>
			</div>

			<div class="flex-col gap-16" style="max-width: 400px;">
				<bc-textarea v-model="textareaBasic" placeholder="Обычный текст" :is-not-allowed="true"/>
				<bc-textarea v-model="textareaRequired" placeholder="Обязательное поле" required />
				<bc-textarea v-model="textareaMaxLen" placeholder="Описание (макс. 200 символов)" :max-len="200" :rows="5" />
				<bc-textarea v-model="textareaError" placeholder="С внешней ошибкой" external-error-message="Поле содержит недопустимые символы" />
			</div>
		</section>

		<!-- BcCheckbox -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>BcCheckbox</h4>
				<p class="color-secondary font-0d875">
					Работает в двух режимах: <code>boolean</code> (v-model как true/false) и
					<code>array</code> (v-model как массив, <code>value</code> добавляется/убирается).
				</p>
			</div>

			<div class="flex-col gap-12">
				<bc-checkbox v-model="agree">Согласен с условиями: <strong>{{ agree }}</strong></bc-checkbox>

				<p class="font-0d875">Массив: {{ selectedFruits }}</p>
				<div class="flex gap-16">
					<bc-checkbox v-model="selectedFruits" value="apple">Яблоко</bc-checkbox>
					<bc-checkbox v-model="selectedFruits" value="banana">Банан</bc-checkbox>
					<bc-checkbox v-model="selectedFruits" value="cherry">Вишня</bc-checkbox>
				</div>
			</div>
		</section>

		<!-- BcDropdown -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>BcDropdown</h4>
				<p class="color-secondary font-0d875">
					Выпадающий список. Автопозиционирование (вверх/вниз). Пропсы: <code>options</code>,
					<code>placeholder</code>, <code>resetEl</code> (показать "Не выбрано"),
					<code>readonly</code>. Слоты: <code>#head</code>, <code>#option</code>.
				</p>
			</div>

			<div class="flex gap-16 flex-wrap items-start" style="max-width: 600px;">
				<div class="flex-col gap-8" style="width: 250px;">
					<bc-dropdown
						v-model="dropdownValue"
						:options="dropdownOptions"
						placeholder="Выберите тип"
					/>
					<span class="font-0d75 color-secondary">Выбрано: {{ dropdownValue ?? 'ничего' }}</span>
				</div>

				<div style="width: 250px;">
					<bc-dropdown
						v-model="dropdownValue"
						:options="dropdownOptions"
						placeholder="Без сброса"
						:reset-el="false"
					/>
				</div>
			</div>
		</section>
	</div>
</template>
