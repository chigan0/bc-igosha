<script setup lang="ts">
	import { computed, type Component } from 'vue';
	import { useRoute } from 'vue-router';

	import { sidebarConfig } from '@core/shared/config';
	import { ChevronRightIcon } from '@heroicons/vue/16/solid';
	import { Skeleton } from '@bibizyanki/bc-vue-ui';

	const props = withDefaults(defineProps<{
		title?: string | null
		/** Переопределяет текст справа от шеврона (по умолчанию — activeItem.title из sidebarConfig) */
		location?: string | null
		description?: string | null
		singleTitle?: string | null
		singleTitlePending?: boolean
		/** Скелетон для строки title → location (пропсы приходят асинхронно — из fetchOne и т.п.) */
		titlePending?: boolean
		/** Переопределяет иконку слева (по умолчанию — activeItem.icon из sidebarConfig) */
		icon?: Component | null
	}>(), {
		title: null,
		location: null,
		description: null,
		singleTitle: null,
		singleTitlePending: false,
		titlePending: false,
		icon: null,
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
	const resolvedLocation = computed(() => props.location ?? breadcrumb.value?.activeItem.title);
	const resolvedIcon = computed(() => props.icon ?? breadcrumb.value?.activeItem.icon ?? null);
</script>

<template>
	<div class="flex gap-8 breadcrumb">
		<div class="flex gap-12 align-center">
			<component
				:is="resolvedIcon"
				v-if="resolvedIcon"
				class="breadcrumb__icon"
			/>

			<div class="flex-col gap-6">
				<skeleton
					:is-loading="singleTitlePending"
					v-if="singleTitle"
					class="breadcrumb-single"
					height="25px"
				>
					<p v-text="singleTitle"></p>
				</skeleton>

				<skeleton :is-loading="titlePending" height="20px" width="160px">
					<div class="flex gap-6 align-stretch" :class="{ 'is-sub': singleTitle != null }">
						<h1
							class="font-1d25 text-up"
							v-text="resolvedTitle"
						></h1>

						<div
							v-if="resolvedLocation"
							class="breadcrumb-location flex-y-center gap-4 font-0d875 font-500"
							style="color: #7B8287;"
						>
							<chevron-right-icon/>
							<p v-text="resolvedLocation" class="sub-text--500"></p>
						</div>
					</div>
				</skeleton>

				<div class="sub-text--500" v-show="!singleTitle && description">
					<p class="font-0d875" v-text="description"></p>
				</div>

				<slot name="sub" />
			</div>
		</div>

		<div class="breadcrumb-d-block">
			<slot></slot>
		</div>
	</div>
</template>

<style scoped>
	.breadcrumb{
		vertical-align: middle;
		align-items: center;
	}

	.breadcrumb-single{
		font-size: 1.25rem;
		font-weight: 700;
		padding-bottom: 4px;
	}

	.breadcrumb-d-block{
		flex-grow: var(--d-b-grow, 1);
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
