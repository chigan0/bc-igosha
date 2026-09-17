<script setup lang="ts">
	import { inject, ref, type Ref } from 'vue';
	import { BcTooltip } from '@bibizyanki/bc-vue-ui';
	import type { SidebarItem } from '@core/shared';

	type sidebarProps = Pick<SidebarItem, "title" | "icon" | "to">;
	const props = withDefaults(defineProps<sidebarProps>(), {});

	const isMini = inject<Ref<boolean>>('sidebarMini', ref(false));
	const emit = defineEmits<{ navigate: [] }>();
</script>

<template>
	<BcTooltip :text="props.title" :deg="90" :gap="12" :disabled="!isMini" class="item-tooltip">
		<router-link :to="to" v-slot="{ isActive }" class="section-item grow-1 overflow-hidden">
			<div class="section-item__container flex-y-center c-pointer" :class="{ 'active': isActive }" @click="emit('navigate')">
				<component :is="icon" class="icon section-item__icon" />
				<p v-text="title"></p>
			</div>
		</router-link>
	</BcTooltip>

	<!-- <div>
		<chevron-down-icon class="icon size-18"/> 
	</div> -->
</template>

<style scoped>
	.item-tooltip {
		display: block;
		width: 100%;
	}

	.section-item{
		color: var(--grey-100);
		font-weight: 500;
		transition: background var(--sidebar-transition, .3s);
		display: block;
		border-radius: var(--section-item-radius);

		&:hover{
			background: var(--sidebar-hover-bg, rgba(255, 255, 255, .1));
		}
	}

	.section-item__container{
		padding: var(--sidebar-item-padding, 10px 8px);
		gap: 8px;
		justify-content: var(--content-pos, flex-start);
		transition: color var(--sidebar-transition, .3s), background var(--sidebar-transition, .3s), transform .3s;
	}

	.section-item__icon{
		width: var(--sidebar-icon-size, 20px);
		height: var(--sidebar-icon-size, 20px);
		flex-shrink: 0;
		transition: transform .3s;
	}

	.section-item__container p{
		font-size: var(--sidebar-font-size, .875rem);
		display: var(--text-display, unset);
		white-space: nowrap;
		text-overflow: ellipsis;
	}

	.active{
		color: var(--sidebar-active-color, #9296E3);
		background: var(--sidebar-active-bg, #9296E31A);
	}

	.active > svg{
		transform: scale(1.175);
	}

	.section-item a{
		color: var(--grey-100);
	}
</style>