<script setup lang="ts">
	import { computed, type Component } from 'vue';
	import { RouterLink } from 'vue-router';
	import { BcIcon, BcBtn } from '@bibizyanki/bc-vue-ui';
	import { ArrowRightIcon } from '@heroicons/vue/24/outline';
	import BcCard from './BcCard.vue';

	const props = defineProps<{
		icon:  Component;
		title: string;
		label: string;
		to?:   string | null;
	}>();

	const emit = defineEmits<{ click: [event: MouseEvent] }>();

	const isExternal = computed(() => !!props.to && /^https?:\/\//.test(props.to));

	// Внешняя ссылка -> <a>, внутренний путь -> <router-link>, без to -> кнопка с событием click
	const goToTag = computed(() => {
		if (!props.to)  return BcBtn;
		if (isExternal.value) return 'a';
		return RouterLink;
	});

	const goToProps = computed(() => {
		if (!props.to)        return { type: 'button' };
		if (isExternal.value) return { href: props.to, target: '_blank', rel: 'noopener' };
		return { to: props.to };
	});
</script>

<template>
	<bc-card class="link-card flex-col gap-12" style="--bc-card-padding: 20px; --bc-card-br: 16px;">
		<div class="link-card__head">
			<bc-icon gap="8px">
				<template #icon>
					<component :is="icon" class="icon size-24"/>
				</template>
				<h5 class="font-1d125">{{ title }}</h5>
			</bc-icon>
		</div>
		<div class="link-card__sub flex-between-y-center gap-12">
			<p class="font-0d75">{{ label }}</p>

			<component
				:is="goToTag"
				v-bind="goToProps"
				class="link-card__go-to flex-center"
				@click="emit('click', $event)"
			>
				<arrow-right-icon class="icon size-18"/>
			</component>
		</div>
	</bc-card>
</template>

<style scoped>
	.link-card__head{
		color: var(--link-card-color, rgba(37, 99, 235, 1));
		position: relative;
	}

	.link-card__head::after{
		content: "";
		max-width: var(--link-card-bar-width, 96px);
		width: 100%;
		background-color: var(--link-card-color, rgba(37, 99, 235, 1));
		height: 3px;
		margin-top: 12px;
		border-radius: 112px;
		display: block;
	}

	.link-card__sub{
		color: var(--grey-500-1);
	}

	.link-card__go-to{
		border: none;
		padding: 0;
		cursor: pointer;
		border-radius: 50%;
		background-color: var(--grey-100);
		width: var(--link-card-go-to-size, 40px);
		height: var(--link-card-go-to-size, 40px);
		color: black;
		text-decoration: none;
		transition: background-color .15s ease, color .15s ease;
	}

	.link-card__go-to:hover{
		background-color: var(--link-card-color, rgba(37, 99, 235, 1));
		color: var(--color-white, #fff);
	}
</style>
