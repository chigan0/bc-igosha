<script setup lang="ts">
	import { watch } from 'vue';
	import { useRouter } from 'vue-router';
	import { useAuthStore, useUserStore } from './entities/session';
	import { useAppStore } from './app/app.store';
	import { BcSplash } from './shared/ui';

	const authStore = useAuthStore();
	const userStore = useUserStore();
	const appStore  = useAppStore();
	const router    = useRouter();

	router.isReady().then(() => appStore.setReady());

	watch(() => authStore.isAuthenticated, (isAuth) => {
		if (isAuth) userStore.fetchMe();
		else        userStore.clearUser();
	}, { immediate: true });
</script>

<template>
	<bc-splash :visible="!appStore.ready">
		<router-view v-slot="{ Component }">
			<component :is="Component" />
		</router-view>
	</bc-splash>
</template>

<style>
	.bc-splash-fade-leave-active { transition: opacity .4s ease; }
	.bc-splash-fade-leave-to     { opacity: 0; }
</style>