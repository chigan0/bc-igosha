<script setup lang="ts">
	const props = defineProps<{
		itemCount?:  number;
		columnCount?: number;
	}>();

	const itemCount  = props.itemCount  ?? 3;
</script>

<template>
	<ul class="entity-list flex-col gap-16">
		<li v-for="n in itemCount" :key="n" />
	</ul>
</template>
