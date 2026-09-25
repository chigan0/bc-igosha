<script setup lang="ts">
	import { computed } from 'vue';
	import { BcImg } from '@bibizyanki/bc-vue-ui';

	const props = defineProps<{
		firstName: string | null;
		lastName:  string | null;
		src?:      string | null;
	}>();

	const initials = computed(() => {
		const f = props.firstName?.[0] ?? '';
		const l = props.lastName?.[0]  ?? '';
		return (f + l) || '??';
	});
</script>

<template>
	<div class="user-avatar">
		<BcImg v-if="src" class="w-100 h-100 object-fit-cover" :src="src" :alt="initials" />
		<span v-else class="user-avatar__initials">{{ initials }}</span>
	</div>
</template>

<style scoped>
	.user-avatar {
		width:         var(--avatar-size, 38px);
		height:        var(--avatar-size, 38px);
		font-size:     var(--avatar-font-size, .75rem);
		border-radius: 50%;
		background:    var(--grey-200, var(--color-white));
		color:         var(--color-primary-600);
		display:       flex;
		align-items:   center;
		justify-content: center;
		flex-shrink:   0;
		overflow:      hidden;
	}

	.user-avatar__initials {
		font-weight:    600;
		text-transform: uppercase;
	}
</style>
