<script setup lang="ts">
	import { computed } from 'vue';
	import { UserAvatar } from '@core/shared/ui';
	import { mediaUrl } from '@core/shared';
	import { useUserStore } from '../model/user.store';

	const userStore = useUserStore();

	const src = computed(() => mediaUrl(userStore.avatar) ?? null);
</script>

<template>
	<UserAvatar
		:src="src"
		:first-name="userStore.firstName"
		:last-name="userStore.lastName"
	/>
</template>
