<script setup lang="ts">
	import { ref, watch } from 'vue';
	import { ArrowUpIcon } from '@heroicons/vue/24/outline';

	const props = defineProps<{
		isVisible: boolean;
		scrollPercent: number;
	}>();

	const emit = defineEmits<{ (e: 'scrollToTop'): void }>();

	const toTopButton = ref<HTMLElement | null>(null);

	watch(() => props.scrollPercent, (newPercent) => {
		if (toTopButton.value) {
			toTopButton.value.style.setProperty('--percent', `${newPercent}%`);
		}
	});
</script>

<template>
	<Transition name="fade">
		<div 
			v-show="isVisible"
			ref="toTopButton" 
			class="to-top-btn flex-container-combo3 c-pointer" 
			@click="emit('scrollToTop')">
			<ArrowUpIcon/>
		</div>
	</Transition>
</template>

<style scoped>
    .to-top-btn { 
        --percent: 0%;
        position: fixed;
        background: var(--grey-100);
        bottom: 0;
        right: 0;
        transform: translate(-100%, -100%);
        z-index: 15;
        width: 46px;
        height: 46px;
        border-radius: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .to-top-btn::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border-radius: 16px;
        background: linear-gradient(to right, var(--color-primary-600) var(--percent, 0%), transparent var(--percent, 0%));
        box-sizing: border-box;
        pointer-events: none;
    }
    .to-top-btn::after{
        content: '';
        position: relative;
        display: block;
        width: 90%;
        height: 90%;
        border-radius: 16px;
        background-color: var(--grey-100);
    }
    .to-top-btn > svg{
        position: absolute;
        z-index: 16;
        width: 18px;
        height: 18px;
        color: var(--color-primary-600);
    }

	.fade-enter-active,
	.fade-leave-active {
		transition: opacity 0.3s ease;
	}
	.fade-enter-from,
	.fade-leave-to {
		opacity: 0;
	}
</style>