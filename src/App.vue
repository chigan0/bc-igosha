<script setup lang="ts">
	import { watch } from 'vue';
	import { useAuthStore } from './entities/session';
	import { useUserStore } from './entities/session';

	const authStore = useAuthStore();
    const userStore = useUserStore();

	watch(() => authStore.isAuthenticated, (isAuth) => {
		if (isAuth) {
			userStore.fetchMe();
		} 
		
		else {
			userStore.clearUser();
		}
	}, { immediate: true });
</script>

<template>
	<router-view v-slot="{Component}">
		<component :is="Component">

		</component>
	</router-view>
</template>

 