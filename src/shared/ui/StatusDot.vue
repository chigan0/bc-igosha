<script lang="ts" setup>
	import type { StatusDotProps } from './types';

	const props = withDefaults(defineProps<StatusDotProps>(), {
		status: true,
		tPlaceholder: "Active",
		fPlaceholder: "In active"
	})

	const getStatusClass = () => props.status ? 'active': 'in-active';
	const getPlaceholder = () => {
		return props.status ? props.tPlaceholder || props.status : props.fPlaceholder || props.status
	}
</script>

<template>
	<div class="status-dot">
		<div class="status-dot-box" :class="[getStatusClass()]"></div>
	
		<div class="status-dot-body" :class="[getStatusClass()]">
			<slot :status="status" :placeholder="getPlaceholder()"> 
				<p v-text="getPlaceholder()"></p> 
			</slot>
		</div>
	</div>
</template>

<style scoped>
	.status-dot{
		position: relative;
		--a-cl: #059669;
		--ia-cl: #E36161;
	}

	.status-dot-body{
		padding-left: 16px !important;
		font-size: 14px;
	}

	.status-dot-box{
		position: absolute;
		left: 0;
		top: 50%;
		width: 8px;
		height: 8px;
		transform: translate(0, -50%);
		border-radius: 50%;
	}

	.active .status-dot-box, .active.status-dot-box {
		background-color: var(--a-cl);
	}
	.in-active .status-dot-box, .in-active.status-dot-box {
		background-color: var(--ia-cl);
	}

	.active.status-dot-body {
		color: var(--text-cl, var(--a-cl));
	}
	.in-active.status-dot-body {
		color: var(--text-cl, var(--ia-cl));
	}
</style>