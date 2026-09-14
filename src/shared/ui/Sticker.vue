<script lang="ts" setup>
	import { StickerTheme } from './types';

	defineProps<{
		theme?: StickerTheme
	}>()
</script>

<template>
	<div class="sticker" :class="theme && `sticker--${theme}`">
		<slot></slot>
	</div>
</template>

<style scoped>
	.sticker{
		padding: var(--sticker-p, 6px 10px);
		font-size: var(--sticker-f-size, .875rem);
		font-weight: var(--sticker-f-weight, 700);
		border-radius: var(--sticker-br, 8px);
		background-color: var(--sticker-bg, #F3F4F6);
		color: var(--sticker-cl, #4B5563);
		white-space: nowrap;
	}

	.sticker--neutral {
		--sticker-bg: #F3F4F6;
		--sticker-cl: #4B5563;
	}

	.sticker--info {
		--sticker-bg: #DBEAFE;
		--sticker-cl: var(--color-primary-600);
	}

	.sticker--success {
		--sticker-bg: #D1FAE5;
		--sticker-cl: #059669;
	}

	.sticker--warning {
		--sticker-bg: #FEF3C7;
		--sticker-cl: #D97706;
	}

	.sticker--danger {
		--sticker-bg: #FEE2E2;
		--sticker-cl: #DC2626;
	}

	.sticker--pending {
		--sticker-bg: #F4F0FF;
		--sticker-cl: #7C68D4;
	}
</style>
