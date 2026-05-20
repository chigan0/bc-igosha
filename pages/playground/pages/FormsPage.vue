<script setup lang="ts">
	import { ref } from 'vue';
	import { BcFormCreate, BcFormModal, type FormField } from '@/shared/ui';
	import { FileAccept, phoneKzMask, createMask } from '@bibizyanki/bc-vue-ui';

	// ===== Демо-данные для select/multiselect =====
	const roleOptions = [
		{ key: 'admin', placeholder: 'Администратор' },
		{ key: 'manager', placeholder: 'Менеджер' },
		{ key: 'user', placeholder: 'Пользователь' },
	];

	const permissionOptions = ref([
		{ uuid: '1', name: 'Создание заявок' },
		{ uuid: '2', name: 'Редактирование заявок' },
		{ uuid: '3', name: 'Удаление заявок' },
		{ uuid: '4', name: 'Управление ролями' },
		{ uuid: '5', name: 'Управление пользователями' },
	]);

	const departments = ref([
		{ id: 'd1', name: 'Разработка', head: 'Иванов А.' },
		{ id: 'd2', name: 'Дизайн', head: 'Петрова М.' },
		{ id: 'd3', name: 'QA', head: 'Сидоров К.' },
		{ id: 'd4', name: 'DevOps', head: 'Козлов Д.' },
		{ id: 'd5', name: 'Аналитика', head: 'Волкова Е.' },
		{ id: 'd6', name: 'Поддержка', head: 'Новиков И.' },
	]);

	// ===== 1. Базовая форма =====
	const basicSchema: FormField[] = [
		{ key: 'name', label: 'Имя', type: 'input', required: true, maxLen: 50 },
		{ key: 'email', label: 'Email', type: 'input', email: true, required: true },
		{ key: 'age', label: 'Возраст', type: 'input', inputType: 'number' },
	];

	const basicData = ref<Record<string, any>>({ name: null, email: null, age: null });

	const onBasicSubmit = (data: Record<string, any>) => {
		console.log('Basic form submit:', data);
		alert(JSON.stringify(data, null, 2));
	};

	// ===== 2. Полная форма (все типы) =====
	const fullSchema: FormField[] = [
		{ key: 'username', label: 'Логин', type: 'input', required: true, placeholder: 'Введите логин' },
		{ key: 'role', label: 'Роль', type: 'select', required: true, options: roleOptions },
		{
			key: 'permissions', label: 'Права доступа', type: 'multiselect',
			options: permissionOptions,
			optionKey: (p) => p.uuid,
			optionLabel: (p) => p.name,
			placeholder: 'Выберите права',
		},
		{ key: 'is_active', label: 'Активный пользователь', type: 'checkbox', default: true },
		{ key: 'bio', label: 'Описание', type: 'input', description: 'Краткое описание пользователя', maxLen: 200 },
	];

	const fullData = ref<Record<string, any>>({
		username: null,
		role: null,
		permissions: [],
		is_active: true,
		bio: null,
	});

	const onFullSubmit = (data: Record<string, any>) => {
		console.log('Full form submit:', data);
		alert(JSON.stringify(data, null, 2));
	};

	// ===== 3. Форма с кастомным слотом =====
	const customSchema: FormField[] = [
		{ key: 'title', label: 'Название', type: 'input', required: true },
		{ key: 'priority', label: 'Приоритет', type: 'input' },
	];

	const customData = ref<Record<string, any>>({ title: null, priority: 'medium' });

	const priorities = ['low', 'medium', 'high', 'critical'] as const;
	const priorityLabels: Record<string, string> = {
		low: 'Низкий',
		medium: 'Средний',
		high: 'Высокий',
		critical: 'Критический',
	};
	const priorityColors: Record<string, string> = {
		low: '#10b981',
		medium: '#f59e0b',
		high: '#f97316',
		critical: '#ef4444',
	};

	const onCustomSubmit = (data: Record<string, any>) => {
		console.log('Custom form submit:', data);
		alert(JSON.stringify(data, null, 2));
	};

	// ===== 4. Форма без кнопки (внешнее управление) =====
	const externalSchema: FormField[] = [
		{ key: 'search', label: 'Поиск', type: 'input', placeholder: 'Введите запрос...' },
		{ key: 'category', label: 'Категория', type: 'select', options: roleOptions },
	];

	const externalData = ref<Record<string, any>>({ search: null, category: null });
	const externalFormRef = ref<InstanceType<typeof BcFormCreate>>();

	const onExternalAction = () => {
		if (externalFormRef.value?.validate()) {
			alert('Форма валидна!\n' + JSON.stringify(externalData.value, null, 2));
		} else {
			alert('Заполните обязательные поля');
		}
	};

	// ===== 5. MultiSelect с ограничениями =====
	const msSchema: FormField[] = [
		{
			key: 'departments', label: 'Отделы (макс 3)', type: 'multiselect',
			required: true,
			options: departments,
			optionKey: (d) => d.id,
			optionLabel: (d) => `${d.name} — ${d.head}`,
			max: 3, min: 1,
			placeholder: 'Выберите отделы',
		},
		{
			key: 'tags', label: 'Теги', type: 'multiselect',
			options: [
				{ uuid: 't1', name: 'Срочно' },
				{ uuid: 't2', name: 'Баг' },
				{ uuid: 't3', name: 'Фича' },
				{ uuid: 't4', name: 'Рефакторинг' },
				{ uuid: 't5', name: 'Документация' },
			],
			optionKey: (t) => t.uuid,
			optionLabel: (t) => t.name,
			placeholder: 'Добавьте теги',
			description: 'Без ограничений по количеству',
		},
		{
			key: 'reviewer', label: 'Ревьювер', type: 'select',
			options: [
				{ key: 'ivan', placeholder: 'Иванов А.' },
				{ key: 'maria', placeholder: 'Петрова М.' },
				{ key: 'konstantin', placeholder: 'Сидоров К.' },
			],
		},
	];

	const msData = ref<Record<string, any>>({ departments: [], tags: [], reviewer: null });

	const onMsSubmit = (data: Record<string, any>) => {
		console.log('MultiSelect form:', data);
		alert(JSON.stringify(data, null, 2));
	};

	// ===== 6. Форма с файлами =====
	const fileSchema: FormField[] = [
		{ key: 'title', label: 'Название документа', type: 'input', required: true },
		{
			key: 'avatar', label: 'Аватар', type: 'file',
			accept: [FileAccept.PNG, FileAccept.JPEG, FileAccept.WEBP],
			maxSize: 2,
			description: 'Одно изображение, макс 2 МБ',
		},
		{
			key: 'attachments', label: 'Вложения', type: 'file',
			multiple: true,
			accept: [FileAccept.PDF, FileAccept.DOCX, FileAccept.IMAGE_ALL],
			maxSize: 10,
			description: 'Несколько файлов: PDF, DOCX, изображения',
		},
	];

	const fileData = ref<Record<string, any>>({ title: null, avatar: {}, attachments: {} });

	const fileReplacer = (_: string, v: unknown) =>
		v instanceof File ? `[File: ${v.name}]` : v;

	const onFileSubmit = (data: Record<string, any>) => {
		console.log('File form:', data);
		const avatarFiles = Object.values(data.avatar ?? {}).map((f: any) => f.name);
		const attachFiles = Object.values(data.attachments ?? {}).map((f: any) => f.name);
		alert(`Заголовок: ${data.title}\nАватар: ${avatarFiles.join(', ') || '—'}\nВложения: ${attachFiles.join(', ') || '—'}`);
	};

	// ===== 7. Маски и email валидация =====
	const innMask = createMask('############', { maxLen: 12 });

	const masksSchema: FormField[] = [
		{ key: 'phone', label: 'Телефон (КЗ)', type: 'input', required: true, mask: phoneKzMask },
		{ key: 'inn', label: 'ИНН', type: 'input', mask: innMask, placeholder: '12-значный ИНН' },
		{ key: 'email', label: 'Email', type: 'input', email: true, required: true },
		{ key: 'card', label: 'Номер карты', type: 'input', mask: createMask('#### #### #### ####') },
	];

	const masksData = ref<Record<string, any>>({ phone: null, inn: null, email: null, card: null });

	const onMasksSubmit = (data: Record<string, any>) => {
		console.log('Masks form:', data);
		alert(JSON.stringify(data, null, 2));
	};

	// ===== 8. Реальный кейс — создание пользователя =====
	const userSchema: FormField[] = [
		{ key: 'last_name', label: 'Фамилия', type: 'input', required: true, maxLen: 50 },
		{ key: 'first_name', label: 'Имя', type: 'input', required: true, maxLen: 50 },
		{ key: 'middle_name', label: 'Отчество', type: 'input', maxLen: 50 },
		{ key: 'email', label: 'Email', type: 'input', email: true, required: true },
		{ key: 'phone', label: 'Телефон', type: 'input', mask: phoneKzMask },
		{ key: 'role', label: 'Роль', type: 'select', required: true, options: roleOptions },
		{
			key: 'departments', label: 'Отделы', type: 'multiselect',
			options: departments,
			optionKey: (d) => d.id,
			optionLabel: (d) => d.name,
			placeholder: 'Назначить в отделы',
		},
		{
			key: 'permissions', label: 'Дополнительные права', type: 'multiselect',
			options: permissionOptions,
			optionKey: (p) => p.uuid,
			optionLabel: (p) => p.name,
			description: 'Права сверх тех, что даёт роль',
		},
		{ key: 'is_active', label: 'Активный', type: 'checkbox', default: true },
		{ key: 'send_invite', label: 'Отправить приглашение на email', type: 'checkbox', default: true },
	];

	const userData = ref<Record<string, any>>({
		last_name: null, first_name: null, middle_name: null,
		email: null, phone: null,
		role: null, departments: [], permissions: [],
		is_active: true, send_invite: true,
	});

	const userFormRef = ref<InstanceType<typeof BcFormCreate>>();
	const userLoading = ref(false);

	const onUserSubmit = async (data: Record<string, any>) => {
		userLoading.value = true;
		console.log('User create:', data);
		await new Promise(r => setTimeout(r, 1500));
		userLoading.value = false;
		alert('Пользователь создан!\n' + JSON.stringify(data, null, 2));
	};

	// ===== 9. Модалка (BcFormModal) =====
	const modalSchema: FormField[] = [
		{ key: 'name', label: 'Название роли', type: 'input', required: true, maxLen: 50 },
		{ key: 'is_system', label: 'Системная роль', type: 'checkbox', default: false },
		{
			key: 'permissions', label: 'Права доступа', type: 'multiselect',
			options: permissionOptions,
			optionKey: (p) => p.uuid,
			optionLabel: (p) => p.name,
			placeholder: 'Выберите права',
		},
	];

	const modalData = ref<Record<string, any>>({ name: null, is_system: false, permissions: [] });
	const modalRef = ref<InstanceType<typeof BcFormModal>>();
	const modalLoading = ref(false);

	const onModalSubmit = async (data: Record<string, any>) => {
		modalLoading.value = true;
		console.log('Modal form:', data);
		await new Promise(r => setTimeout(r, 1000));
		modalLoading.value = false;
		modalRef.value?.close();
		alert('Роль создана!\n' + JSON.stringify(data, null, 2));
	};
</script>

<template>
	<div class="flex-col gap-48">

		<!-- 1. Базовая форма -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>Базовая форма</h4>
				<p class="color-secondary font-0d875">
					Инпуты с валидацией. Email 1 с проверкой <code>email: true</code>.
				</p>
			</div>

			<div class="playground-card">
				<bc-form-create
					v-model="basicData"
					:schema="basicSchema"
					submit-text="Отправить"
					@submit="onBasicSubmit"
				/> 
			</div>

			<details class="playground-details">
				<summary>v-model данные</summary>
				<pre>{{ JSON.stringify(basicData, null, 2) }}</pre>
			</details>
		</section>

		<!-- 2. Полная форма -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>Полная форма (все типы полей)</h4>
				<p class="color-secondary font-0d875">
					Input, Select, MultiSelect, Checkbox — всё в одной форме.
				</p>
			</div>

			<div class="playground-card">
				<bc-form-create
					v-model="fullData"
					:schema="fullSchema"
					submit-text="Сохранить"
					@submit="onFullSubmit"
				/>
			</div>

			<details class="playground-details">
				<summary>v-model данные</summary>
				<pre>{{ JSON.stringify(fullData, null, 2) }}</pre>
			</details>
		</section>

		<!-- 3. Кастомный слот -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>Кастомный слот #field-priority</h4>
				<p class="color-secondary font-0d875">
					Поле «Приоритет» заменено кастомными кнопками через слот <code>#field-priority</code>.
				</p>
			</div>

			<div class="playground-card">
				<bc-form-create
					v-model="customData"
					:schema="customSchema"
					@submit="onCustomSubmit"
				>
					<template #field-priority="{ value, update }">
						<div class="flex gap-8 flex-wrap">
							<button
								v-for="p in priorities"
								:key="p"
								type="button"
								class="priority-btn"
								:class="{ 'is-active': value === p }"
								:style="value === p ? { backgroundColor: priorityColors[p], color: '#fff' } : {}"
								@click="update(p)"
							>
								{{ priorityLabels[p] }}
							</button>
						</div>
					</template>
				</bc-form-create>
			</div>

			<details class="playground-details">
				<summary>v-model данные</summary>
				<pre>{{ JSON.stringify(customData, null, 2) }}</pre>
			</details>
		</section>

		<!-- 4. Без кнопки, внешнее управление -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>Внешнее управление (showSubmit: false)</h4>
				<p class="color-secondary font-0d875">
					Кнопка снаружи, валидация через <code>ref.validate()</code>.
				</p>
			</div>

			<div class="playground-card flex-col gap-16">
				<bc-form-create
					ref="externalFormRef"
					v-model="externalData"
					:schema="externalSchema"
					:show-submit="false"
				/>

				<div class="flex justify-end gap-8">
					<button class="ext-btn ext-btn--secondary" @click="externalFormRef?.reset()">
						Сбросить
					</button>
					<button class="ext-btn ext-btn--primary" @click="onExternalAction">
						Применить фильтры
					</button>
				</div>
			</div>

			<details class="playground-details">
				<summary>v-model данные</summary>
				<pre>{{ JSON.stringify(externalData, null, 2) }}</pre>
			</details>
		</section>

		<!-- 5. MultiSelect с ограничениями -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>MultiSelect (min/max, ref-опции, select)</h4>
				<p class="color-secondary font-0d875">
					Отделы — макс 3, мин 1 (required). Теги — без лимита. Ревьювер — обычный select.
				</p>
			</div>

			<div class="playground-card">
				<bc-form-create
					v-model="msData"
					:schema="msSchema"
					submit-text="Назначить"
					@submit="onMsSubmit"
				/>
			</div>

			<details class="playground-details" open>
				<summary>v-model данные</summary>
				<pre>{{ JSON.stringify(msData, null, 2) }}</pre>
			</details>
		</section>

		<!-- 6. Форма с файлами -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>File Upload</h4>
				<p class="color-secondary font-0d875">
					Аватар — одно изображение (PNG/JPEG/WEBP, 2 МБ). Вложения — множественный выбор (PDF, DOCX, картинки, 10 МБ).
				</p>
			</div>

			<div class="playground-card">
				<bc-form-create
					v-model="fileData"
					:schema="fileSchema"
					submit-text="Загрузить"
					@submit="onFileSubmit"
				/>
			</div>

			<details class="playground-details" open>
				<summary>v-model данные (обновляется реактивно)</summary>
				<pre>{{ JSON.stringify(fileData, fileReplacer, 2) }}</pre>
			</details>
		</section>

		<!-- 7. Маски и Email -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>Маски и Email валидация</h4>
				<p class="color-secondary font-0d875">
					Телефон КЗ (<code>phoneKzMask</code>), ИНН, номер карты (<code>createMask</code>),
					email с regex-валидацией (<code>email: true</code>).
				</p>
			</div>

			<div class="playground-card">
				<bc-form-create
					v-model="masksData"
					:schema="masksSchema"
					submit-text="Проверить"
					@submit="onMasksSubmit"
				/>
			</div>

			<details class="playground-details" open>
				<summary>v-model данные</summary>
				<pre>{{ JSON.stringify(masksData, null, 2) }}</pre>
			</details>
		</section>

		<!-- 8. Сложная форма — создание пользователя -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>Реальный кейс: создание пользователя</h4>
				<p class="color-secondary font-0d875">
					10 полей, все типы, маска телефона, email, loading-состояние, кастомный <code>#actions</code>.
				</p>
			</div>

			<div class="playground-card">
				<bc-form-create
					ref="userFormRef"
					v-model="userData"
					:schema="userSchema"
					:loading="userLoading"
					@submit="onUserSubmit"
				>
					<template #actions="{ validate, loading }">
						<div class="flex justify-end gap-8">
							<button type="button" class="ext-btn ext-btn--secondary" @click="userFormRef?.reset()">
								Очистить
							</button>
							<button
								type="submit"
								class="ext-btn ext-btn--primary"
								:disabled="loading"
								@click.prevent="validate() && onUserSubmit(userData)"
							>
								{{ loading ? 'Создание...' : 'Создать пользователя' }}
							</button>
						</div>
					</template>
				</bc-form-create>
			</div>

			<details class="playground-details" open>
				<summary>v-model данные</summary>
				<pre>{{ JSON.stringify(userData, null, 2) }}</pre>
			</details>
		</section>

		<!-- 9. Модалка (BcFormModal) -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>BcFormModal (боковая модалка)</h4>
				<p class="color-secondary font-0d875">
					Форма внутри <code>BcModal</code> с <code>variant="right-slide"</code>.
					Кнопка открывает модалку, форма внутри работает как обычно.
				</p>
			</div>

			<div class="playground-card flex-col gap-16">
				<div class="flex gap-8">
					<button class="ext-btn ext-btn--primary" @click="modalRef?.open()">
						Открыть модалку «Создать роль»
					</button>
				</div>

				<details class="playground-details" open>
					<summary>v-model данные модалки</summary>
					<pre>{{ JSON.stringify(modalData, null, 2) }}</pre>
				</details>
			</div>
		</section>

	</div>

	<!-- Модалка вынесена из основного потока -->
	<bc-form-modal
		ref="modalRef"
		v-model="modalData"
		:schema="modalSchema"
		title="Создание роли"
		submit-text="Создать роль"
		:loading="modalLoading"
		@submit="onModalSubmit"
	/>
</template>

<style scoped>
	.playground-card {
		background: #fff;
		border: 1px solid #e5e7eb;
		border-radius: 16px;
		padding: 24px;
	}

	.playground-details {
		background: #f9fafb;
		border-radius: 8px;
		padding: 12px 16px;
		font-size: 0.8125rem;
	}

	.playground-details summary {
		cursor: pointer;
		font-weight: 500;
		color: #6b7280;
	}

	.playground-details pre {
		margin-top: 8px;
		font-size: 0.75rem;
		color: #374151;
	}

	/* Priority buttons */
	.priority-btn {
		padding: 6px 16px;
		border: 1px solid #d1d5db;
		border-radius: 8px;
		background: #fff;
		font-size: 0.8125rem;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.15s;
	}

	.priority-btn:hover {
		border-color: #9ca3af;
	}

	.priority-btn.is-active {
		border-color: transparent;
	}

	/* External buttons */
	.ext-btn {
		padding: 8px 20px;
		border-radius: 10px;
		border: none;
		font-size: 0.875rem;
		font-weight: 500;
		cursor: pointer;
		transition: opacity 0.15s;
	}

	.ext-btn:hover { opacity: 0.85; }

	.ext-btn--primary {
		background: var(--color-primary, #4769F2);
		color: #fff;
	}

	.ext-btn--secondary {
		background: #f3f4f6;
		color: #374151;
	}
</style>
