<script setup lang="ts">
	import { ref, computed, onMounted } from 'vue';
	import { APP } from '@core/shared/config';

	const props = withDefaults(defineProps<{ visible?: boolean }>(), { visible: true });

	const lines    = () => (APP.preloaderText || APP.name).split('\n');
	const animDone = ref(false);

	const show = computed(() => props.visible || !animDone.value);

	const onAnimEnd = () => { animDone.value = true; };

	onMounted(() => {
		setTimeout(() => { animDone.value = true; }, 1000);
	});
</script>

<template>
	<slot />

	<transition name="bc-splash-fade">
		<div v-if="show" class="bc-splash">
			<div class="bc-splash__text flex-column-center overflow-hidden text-center gap-6">
				<span
					v-for="(line, i) in lines()"
					:key="i"
					:class="['bc-splash__line', i === 0 ? 'bc-splash__line--primary' : 'bc-splash__line--secondary']"
					@animationend="i === lines().length - 1 ? onAnimEnd() : undefined"
				>{{ line }}</span>
			</div>
		</div>
	</transition>
</template>

<style scoped>
	.bc-splash {
		position: fixed;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		background: #0a0a0a;
		z-index: 2147483647;
	}

	.bc-splash__text {
		overflow: hidden;
	}

	.bc-splash__line {
		display: block;
		color: #ffffff;
		line-height: 1;
		letter-spacing: -0.02em;
		font-family: system-ui, -apple-system, sans-serif;
	}

	.bc-splash__line--primary {
		font-size: clamp(3.5rem, 10vw, 6rem);
		font-weight: 900;
		animation: bc-line-up .6s cubic-bezier(0.22, 1, 0.36, 1) both;
	}

	.bc-splash__line--secondary {
		font-size: clamp(1rem, 3vw, 1.75rem);
		font-weight: 300;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: rgba(255, 255, 255, 0.55);
		animation: bc-line-up .6s cubic-bezier(0.22, 1, 0.36, 1) .18s both;
	}

	@keyframes bc-line-up {
		from { opacity: 0; transform: translateY(40px); }
		to   { opacity: 1; transform: translateY(0); }
	}
</style>
