<script setup lang="ts">
	import { computed } from 'vue';

	const props = withDefaults(defineProps<{
		firstName: string | null;
		lastName:  string | null;
		size?:     'sm' | 'md';
	}>(), {
		size: 'md',
	});

	const initials = computed(() => {
		const f = props.firstName?.[0] ?? '';
		const l = props.lastName?.[0]  ?? '';
		return (f + l) || '??';
	});
</script>

<template>
	<div class="user-card flex-y-center gap-10">
		<div :class="['user-card__avatar font-0d75  font-600', `user-card__avatar--${size}`]">
			{{ initials }}
		</div>
		<div :class="['flex-col', size === 'sm' ? 'gap-4' : 'gap-6']">
			<slot />
			<slot name="sub" />
		</div>
	</div>
</template>

<style scoped>
	.user-card__avatar {
		border-radius: 50%;
		background: var(--color-brand-10);
		color: var(--color-primary);
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		text-transform: uppercase;
	}

	.user-card__avatar--md { width: 38px; height: 38px; }
	.user-card__avatar--sm { width: 30px; height: 30px; }
</style>
