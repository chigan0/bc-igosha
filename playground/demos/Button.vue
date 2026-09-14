<script setup lang="ts">
	import { BugAntIcon, ArrowRightIcon } from '@heroicons/vue/24/outline';
	import { BcBtn, BcDotsBtn, BcIconBtn } from '@bibizyanki/bc-vue-ui';

	// '' — brand (дефолт --btn-color)
	const intents = ['', 'btn-danger', 'btn-accept', 'btn-warning', 'btn-info', 'btn-amber', 'btn-neutral'];
	const label = (i: string) => i.replace('btn-', '') || 'brand';
</script>

<template>
	<div class="demo flex-col gap-24">
		<div class="demo__row">
			<span class="demo__label">Fill</span>
			<div class="demo__set">
				<bc-btn 
					v-for="i in intents" 
					:key="i" 
					class="btn btn-fill" 
					:class="i">
				{{ label(i) }}
				</bc-btn>
			</div>
		</div>

		<div class="demo__row">
			<span class="demo__label">Outline</span>
			<div class="demo__set">
				<bc-btn v-for="i in intents" :key="i" class="btn btn-outline" :class="i">{{ label(i) }}</bc-btn>
			</div>
		</div>

		<div class="demo__row">
			<span class="demo__label">Borderless</span>
			<div class="demo__set">
				<bc-btn class="btn btn-fill btn-borderless">brand</bc-btn>
				<bc-btn class="btn btn-fill btn-borderless btn-danger">danger</bc-btn>
				<bc-btn class="btn btn-fill btn-borderless btn-accept">accept</bc-btn>
				<bc-btn class="btn btn-outline btn-borderless btn-info">info</bc-btn>
			</div>
		</div>

		<div class="demo__row">
			<span class="demo__label">Иконка</span>
			<div class="demo__set demo__set--center">
				<bc-icon-btn class="btn btn-fill">
					<template #icon><BugAntIcon /></template>
					слева
				</bc-icon-btn>

				<bc-icon-btn class="btn btn-outline" icon-position="right">
					<template #icon><ArrowRightIcon /></template>
					справа
				</bc-icon-btn>

				<bc-icon-btn class="btn btn-fill btn-accept" aria-label="только иконка">
					<template #icon><BugAntIcon /></template>
				</bc-icon-btn>

				<bc-icon-btn class="btn btn-outline" aria-label="только иконка">
					<template #icon><BugAntIcon /></template>
				</bc-icon-btn>

				<bc-dots-btn aria-label="меню" />
			</div>
		</div>

		<div class="demo__row">
			<h2 class="demo__label">Состояния</h2>
			<div class="demo__set">
				<bc-btn 
					class="btn btn-fill" 
					is-not-allowed>disabled</bc-btn>
				<bc-btn class="btn btn-fill" :loading="true">loading</bc-btn>
				<bc-btn class="btn btn-outline" :loading="true" loading-mode="inline">loading inline</bc-btn>
			</div>
		</div>
	</div>
</template>

<style scoped>
	.demo__row {
		display: grid;
		grid-template-columns: 92px 1fr;
		align-items: start;
		gap: 16px;
	}

	.demo__label {
		padding-top: 9px;
		font-size: .8rem;
		font-weight: 600;
		color: var(--grey-500);
	}

	.demo__set {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}

	.demo__set--center {
		align-items: center;
	}

	@media (max-width: 640px) {
		.demo__row {
			grid-template-columns: 1fr;
			gap: 8px;
		}
		.demo__label {
			padding-top: 0;
		}
	}
</style>
