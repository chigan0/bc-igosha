<script setup lang="ts">
	import UserAvatar from './UserAvatar.vue';

	defineProps<{
		firstName: string | null;
		lastName:  string | null;
		src?:      string | null;
	}>();
</script>

<template>
	<div class="user-card flex-y-center gap-10">
		<UserAvatar :first-name="firstName" :last-name="lastName" :src="src" />
		<div class="flex-col gap-6">
			<slot />
			<slot name="sub" />
		</div>
	</div>
</template>
