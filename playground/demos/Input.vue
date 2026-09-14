<script setup lang="ts">
	import { ref } from 'vue';
	import {
		UserIcon, EnvelopeIcon, MagnifyingGlassIcon, EyeIcon, EyeSlashIcon,
	} from '@heroicons/vue/24/outline';
	import { BcInput, phoneKzMask } from '@bibizyanki/bc-vue-ui';

	const clearableVal = ref('можно стереть');
	const phone = ref('');
	const showPw = ref(false);
</script>

<template>
	<div class="demo flex-col gap-12">
		<div class="demo__row">
			<span class="demo__label">Базовый</span>
			<bc-input class="input" placeholder="Имя" />
		</div>

		<div class="demo__row">
			<span class="demo__label">Иконка слева</span>
			<bc-input class="input" placeholder="Логин" :floating-label="false">
				<template #icon><UserIcon class="ic" /></template>
			</bc-input>
		</div>

		<div class="demo__row">
			<span class="demo__label">Иконка справа</span>
			<bc-input class="input" placeholder="Email" type="email" icon-position="right">
				<template #icon><EnvelopeIcon class="ic" /></template>
			</bc-input>
		</div>

		<div class="demo__row">
			<span class="demo__label">Поиск</span>
			<bc-input class="input" placeholder="Поиск" type="search" :floating-label="true" >
				<template #icon><MagnifyingGlassIcon class="ic" /></template>
			</bc-input>
		</div>

		<div class="demo__row">
			<span class="demo__label">Clearable</span>
			<bc-input class="input" v-model="clearableVal" placeholder="Очищаемое" clearable />
		</div>

		<div class="demo__row">
			<span class="demo__label">Пароль</span>
			<bc-input class="input" :type="showPw ? 'text' : 'password'" placeholder="Пароль">
				<template #actions>
					<button
						type="button"
						class="pw-toggle"
						tabindex="-1"
						:aria-label="showPw ? 'Скрыть пароль' : 'Показать пароль'"
						@mousedown.prevent
						@click="showPw = !showPw"
					>
						<component :is="showPw ? EyeSlashIcon : EyeIcon" class="ic" />
					</button>
				</template>
			</bc-input>
		</div>

		<div class="demo__row">
			<span class="demo__label">Число</span>
			<bc-input class="input" placeholder="Сумма" type="number" />
		</div>

		<div class="demo__row">
			<span class="demo__label">Маска (тел.)</span>
			<bc-input class="input" v-model="phone" placeholder="Телефон" :mask="phoneKzMask" />
		</div>

		<div class="demo__row">
			<span class="demo__label">Required</span>
			<bc-input class="input" placeholder="Обязательное" required />
		</div>

		<div class="demo__row">
			<span class="demo__label">С ошибкой</span>
			<bc-input class="input" placeholder="Поле" external-error-message="Так нельзя" />
		</div>

		<div class="demo__row">
			<span class="demo__label">Readonly</span>
			<bc-input 
                class="input" 
                model-value="Только чтение" 
                placeholder="Readonly" 
                readonly 
            />
		</div>

		<div class="demo__row">
			<span class="demo__label">Без floating</span>
			<bc-input 
                class="input" 
                placeholder="Обычный placeholder" 
                :floating-label="false" 
            />
		</div>
	</div>
</template>

<style scoped>
	.demo__row {
		display: grid;
		grid-template-columns: 130px minmax(0, 320px);
		align-items: start;
		gap: 16px;
	}

	.demo__label {
		padding-top: 12px;
		font-size: .8rem;
		font-weight: 600;
		color: var(--grey-500);
	}

	/* иконки в #icon / #actions слотах — слот рендерится в scope этого компонента */
	.ic {
		width: 18px;
		height: 18px;
	}

	.pw-toggle {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 20px;
		height: 20px;
		padding: 0;
		border: none;
		background: transparent;
		color: var(--bc-input-icon-color, #9CA3AF);
		cursor: pointer;
	}

	@media (max-width: 640px) {
		.demo__row {
			grid-template-columns: 1fr;
			gap: 6px;
		}
		.demo__label {
			padding-top: 0;
		}
	}
</style>
