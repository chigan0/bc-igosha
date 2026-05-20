<script setup lang="ts">
	import { Breadcrumbs } from '@/shared/ui';
	import ChatList from './components/ChatList.vue';
	import MessagePanel from './components/MessagePanel.vue';

	const description = "Список диалогов LLM с клиентами, быстрый доступ к активным и завершённым чатам"
</script>

<template>
	<breadcrumbs class="breadcrumbs" :description="description"/>

	<div class="content-block grow-1 flex">
		<chat-list/>
		<message-panel :active-chat-id="666333"/>
	</div>
</template>

<style>
	/* .chat{
		max-height: calc(100vh - 75px);
		overflow: hidden;
	}

	.chat > div{
		overflow: auto;
	} */

	.chat-head-box{
		max-height: 74px;
		padding: 16px 12px;
		background-color: var(--color-white);
		height: 100%;
	}
</style>

