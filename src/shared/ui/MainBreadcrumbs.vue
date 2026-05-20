<script setup lang="ts">
	import { computed, ref } from 'vue';
	import { useRoute } from 'vue-router';
	
	import { sidebarConfig } from '@/shared/config';
	import { ChevronRightIcon } from '@heroicons/vue/16/solid';
	import { BcScrollObserver, Skeleton } from '@bibizyanki/bc-vue-ui';
	const props = withDefaults(defineProps<{
		title?: string | null;
		description?: string | null; 
		singleTitle?: string | null
		singleTitlePending?: boolean
	}>(), {
		title: null,
		description: null,
		singleTitle: null,
		singleTitlePending: false
	});

	const route = useRoute();

	const findBreadcrumbData = (path: string) => {
		for (const section of sidebarConfig) {
			const foundItem = section.items.find(
				item => path === item.to || path.startsWith(item.to + '/')
			);

			if (foundItem) {
				return {
					sectionTitle: section.title,
					activeItem: foundItem,
				};
			}
		}

		return null;
	};

	const breadcrumb = computed(() => findBreadcrumbData(route.path));

	// Приоритет: пропс > конфиг
	const resolvedTitle = computed(() => props.title ?? breadcrumb.value?.sectionTitle ?? breadcrumb.value?.activeItem.title);
</script>

<template>
	<bc-scroll-observer 
		class="flex gap-8 breadcrumb container-padding"
		scroll-target=".content-block"
		:trigger-offset="25" 
		active-class="breadcrumb--compact"
	>
		<div class="flex gap-12 align-center">
			<component 
				:is="breadcrumb?.activeItem.icon" 
				v-if="breadcrumb?.activeItem.icon" 
				class="breadcrumb__icon"
			/>

			<div class="flex-col gap-4">
				<skeleton 
					:is-loading="singleTitlePending"
					v-if="singleTitle" 
					class="breadcrumb-single" 
					height="25px"
				>
					<p v-text="singleTitle"></p>
				</skeleton>

				<div class="flex gap-6 align-stretch" :class="{ 'is-sub': singleTitle != null }">
					<h1 
						class="font-1d25 text-up" 
						v-text="resolvedTitle"
					></h1>

					<div 
						class="breadcrumb-location flex-y-center gap-4 font-0d875 font-500" 
						style="color: #7B8287;"
					>
						<chevron-right-icon/>
						<p v-text="breadcrumb?.activeItem.title" class="sub-text--500"></p>
					</div>
				</div>

				<div class="sub-text--500" v-show="!singleTitle && description">
					<p class="font-0d875" v-text="description"></p> 
				</div>
			</div>
		</div>

		<div class="grow-1">
			<slot></slot>
		</div>
	</bc-scroll-observer>
</template>

<style scoped>
	.breadcrumb{
		position: sticky;
		top: 0;
		left: 0;
		/* border-bottom: 1px solid var(--gray-50); */
		background-color: var(--color-white);
		/* min-height: 70px; */
		padding-top: 20px;
		padding-bottom: 20px;
		vertical-align: middle;
		align-items: center;
		z-index: 100;
		transition: box-shadow .3s;
	}

	.breadcrumb--compact{
		box-shadow: 0 4px 50px #0000001a;
	}

	.breadcrumb-single{
		font-size: 1.25rem;
		font-weight: 700;
		padding-bottom: 4px;
	}

	.breadcrumb__icon{
		width: 1.5rem;
		height: 1.5rem;
		color: #6B7280
	}

	.is-sub > h1{ 
		font-size: .875rem;
		font-weight: 400;
	}

	.breadcrumb-location > svg {
		width: 16px;
		height: 16px;
	}
</style>