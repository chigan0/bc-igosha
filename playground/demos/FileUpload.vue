<script setup lang="ts">
	import { BcFileUpload } from '@bibizyanki/bc-vue-ui';
</script>

<template>
	<bc-file-upload multiple :max-files="5" :max-size="10" />
</template>
