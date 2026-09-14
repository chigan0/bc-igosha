<script setup lang="ts">
	import { computed } from 'vue';
	import { EElemSize } from '@core/shared';
	import { APP } from '@core/shared/config';

	const props = withDefaults(defineProps<{
		subTitle?: boolean,
		logoBoxSize?: EElemSize,
		logoTitleSize?: EElemSize
	}>(), {
		subTitle: true, 
		logoBoxSize: EElemSize.DEFAULT,
		logoTitleSize: EElemSize.DEFAULT
	})

	const logoBoxClass = computed(
		() => props.logoBoxSize == EElemSize.SMALL ? 'logo-box-small' : 'logo-box' 
	)

	const logoTitleClass = computed(
		() => props.logoTitleSize == EElemSize.SMALL ? 'logo-title-small' : 'logo-title' 
	)

	const firstLetter = () => APP.name[0];
</script> 

<template>
	<div class="logo-block flex-y-center gap-12">
		<div class="flex-center" :class="logoBoxClass">
			<p class="font-600" v-text="firstLetter()"></p>
		</div>
		
		<div class="flex-col gap-4" :class="logoTitleClass">
			<h1 v-text="APP.name" :style="{'white-space': 'nowrap'}"></h1>
			<span class="font-0d875 line-h-p150" v-if="subTitle" v-text="APP.description"></span>
		</div>
	</div>
</template>

<style scoped>
	:is(.logo-box-small, .logo-box){
		color: var(--color-white);
		background-color: var(--color-primary-600);
		border-radius: 12px;
	}

	.logo-box{
		font-size: 1.25rem;
		width: 50px;
		height: 50px;
	}
	
	.logo-box-small{
		font-size: 1rem;
		width: 38px;
		height: 38px;
		min-width: 38px;
		min-height: 38px;
	}

	:is(.logo-title, .logo-title-small){
		color: var(--title-color, #fff);
	}

	.logo-block span{
		color: var(--sub-title-color, #fff);
	}

	.logo-title > h1{
		font-size: 1.25rem;
	}

	.logo-title-small > h1{
		font-size: 1.15rem;
	}

	.logo-title-small > span{
		font-size: .75rem;
	}
</style>