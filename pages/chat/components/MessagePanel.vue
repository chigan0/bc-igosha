<script setup lang="ts">
	import { computed } from 'vue';
	import { BcTabs, Skeleton } from '@/shared/ui';
	import { 
		ChatBubbleLeftRightIcon, 
		PowerIcon, 
		HandThumbUpIcon, 
		SparklesIcon, 
		CommandLineIcon 
	} from '@heroicons/vue/24/outline';

	const props = defineProps<{activeChatId: number | null}>();
	const testItems = [
		{ key: "all", placeholder: "Все чаты" },
		{ key: "archive", placeholder: "Архив" },
		{ key: "favorite", placeholder: "Важное" }
	]

	const testMsg = [
		{ type: "incoming", time: "2025-08-18 11:15:40", content: "привет хочу заказать наполеон", avatar: "https://media.tenor.com/HTvpDqokRBkAAAAM/noiruf-classroom-of-the-elite.gif" },
		{ type: "outgoing", avatar: "https://img.onnada.com/2024/0201/662034559_df116b17_261300.gif", time: "2025-08-18 11:15:40", content: "Оператор отправил: реанимация клиента, Бот ответил: Если вы ещё выбираете, могу предложить для уютного чаепития пару кусочков торта и ассорти макаронов — получится разнообразно и празднично 🧁🍰 Хотите узнать подробнее о каждом варианте или сразу определиться с выбором?" },
		{ type: "incoming", avatar: "https://media.tenor.com/HTvpDqokRBkAAAAM/noiruf-classroom-of-the-elite.gif", time: "2025-08-18 11:15:40", content: "Казакша билесин бе?" },
		{ type: "outgoing", avatar: "https://img.onnada.com/2024/0201/662034559_df116b17_261300.gif",time: "2025-08-18 11:15:40", content: "Әрине, қазақша сөйлесе аламын!" },
		{ type: "outgoing", avatar: "https://img.onnada.com/2024/0201/662034559_df116b17_261300.gif",time: "2025-08-18 11:15:40", content: "Сізге қалай көмектесе аламын? Бүгін қандай тәттілерге тапсырыс бергіңіз келеді?" },
		{ type: "incoming", avatar: "https://media.tenor.com/HTvpDqokRBkAAAAM/noiruf-classroom-of-the-elite.gif", time: "2025-08-18 11:15:40", content: "Так, хочу сделать заказ из горячего цеха мне бы плов" },
		{ type: "outgoing", avatar: "https://img.onnada.com/2024/0201/662034559_df116b17_261300.gif",time: "2025-08-18 11:15:40", content: "Сізге қалай көмектесе аламын? Бүгін қандай тәттілерге тапсырыс бергіңіз келеді?" },
		{ type: "incoming", avatar: "https://media.tenor.com/HTvpDqokRBkAAAAM/noiruf-classroom-of-the-elite.gif", time: "2025-08-18 11:15:40", content: "Так, хочу сделать заказ из горячего цеха мне бы плов" },
		{ type: "outgoing", avatar: "https://img.onnada.com/2024/0201/662034559_df116b17_261300.gif",time: "2025-08-18 11:15:40", content: "Сізге қалай көмектесе аламын? Бүгін қандай тәттілерге тапсырыс бергіңіз келеді?" },
		{ type: "outgoing", avatar: "https://img.onnada.com/2024/0201/662034559_df116b17_261300.gif",time: "2025-08-18 11:15:40", content: "Сізге қалай көмектесе аламын? Бүгін қандай тәттілерге тапсырыс бергіңіз келеді?" },
		{ type: "outgoing", avatar: "https://img.onnada.com/2024/0201/662034559_df116b17_261300.gif", time: "2025-08-18 11:15:40", content: "Оператор отправил: реанимация клиента, Бот ответил: Если вы ещё выбираете, могу предложить для уютного чаепития пару кусочков торта и ассорти макаронов — получится разнообразно и празднично 🧁🍰 Хотите узнать подробнее о каждом варианте или сразу определиться с выбором?" },
	].reverse()
	
	const chatIsSelected = computed(() => props.activeChatId !== null);
</script>

<template>
	<div class="message-panel flex-col grow-1 overflow-hidden">
		<div class="message-panel__head chat-head-box">
			<div class="flex-x-center">
				<bc-tabs :items="testItems" default-key="all" class="head-tabs"/>
			</div>
		</div>

		<div class="message-panel__body grow-1 flex-col overflow-auto">
			<div class="active-chat grow-1 flex-col" v-if="chatIsSelected">
				<div class="active-chat__container flex-column-reverse grow-1 flex-col gap-20 ">

					<div 
						class="chat-message overflow-hidden" 
						v-for="( msg, index ) in testMsg" :key="`msg__${index}`"
						:class="{'chat-message--outgoing': msg.type === 'outgoing' }"
					>
						<div class="chat-message__avatar shrink-0">
							<img class="w-100 h-100 object-fit-cover" :src="msg.avatar" alt="user-avatar">
						</div>
						
						<div class="chat-message__content flex-col gap-10 prose w-100">
							<div class="chat-message__content-text" v-text="msg.content"></div>
							<time datetime="2025-08-18 11:15:40" class="font-0d75 w-max-c" v-text="msg.time"></time>
						</div>
					</div>

					<div class="chat-message overflow-hidden chat-message--outgoing">
						<skeleton class="chat-message__avatar shrink-0">
							<img class="w-100 h-100 object-fit-cover" src="https://img.onnada.com/2024/0201/662034559_df116b17_261300.gif" alt="user-avatar">
						</skeleton>
						
						<div class="chat-message__content flex-col gap-10 prose w-100">
							<skeleton class="chat-message__content-text">
								Оператор отправил: реанимация клиента, Бот ответил: Если вы ещё выбираете, 
								могу предложить для уютного чаепития пару кусочков торта и ассорти макаронов — получится 
								разнообразно и празднично 🧁🍰 Хотите узнать подробнее о каждом варианте 
								или сразу определиться с выбором?
							</skeleton>
							
							<skeleton tag="time" datetime="2025-08-18 11:15:40" class="font-0d75">
								2025-08-18 11:15:40
							</skeleton>
						</div>
					</div>

					<div class="chat-message overflow-hidden">
						<skeleton class="chat-message__avatar shrink-0">
							<img class="w-100 h-100 object-fit-cover" src="https://img.onnada.com/2024/0201/662034559_df116b17_261300.gif" alt="user-avatar">
						</skeleton>
						
						<div class="chat-message__content flex-col gap-10 prose w-100">
							<skeleton class="chat-message__content-text">
								Оператор отправил: реанимация клиента, Бот ответил: Если вы ещё выбираете, 
								могу предложить для уютного чаепития пару кусочков торта и ассорти макаронов — получится 
								разнообразно и празднично 🧁🍰 Хотите узнать подробнее о каждом варианте 
								или сразу определиться с выбором?
							</skeleton>
							
							<skeleton tag="time" datetime="2025-08-18 11:15:40" class="font-0d75 w-max-c">
								2025-08-18 11:15:40
							</skeleton>
						</div>
					</div>

				</div>

				<div class="active-chat__action active-chat__container">
					<div class="action-input-box w-100 h-100 br-10">
						
						<div class="w-100 h-100 active-chat__container flex-y-center gap-10">
							<power-icon class="icon size-20"/>
							<input type="text" class="w-100" placeholder="Напишите здесь что-нибудь...">
							<hand-thumb-up-icon class="icon size-20"/>
							<sparkles-icon class="icon size-20"/>
							<command-line-icon class="icon size-20"/>
						</div>

					</div>
				</div>
			</div>

			<div class="chat-not-selected flex-center w-100 h-100" v-else>
				<div class="flex-col align-center">
					<chat-bubble-left-right-icon/>
					<h2>Чат не выбран</h2>
				</div>
			</div>
		</div>
	</div>
</template>

<style scoped>
	/* ============================================= */
	/* Global & Theming Styles              */
	/* ============================================= */

	/* Стили для дочернего компонента табов */
	.head-tabs {
		--active-bg: var(--color-brand-dark);
		--container-radius: 16px;
		--border-color: var(--gray-400);
		--non-active-text-color: var(--gray-700);
		--item-padding: 8px 20px;
	}

	/* ============================================= */
	/* Main Panel Layout                */
	/* ============================================= */

	/* Главный контейнер всего компонента */
	.message-panel {
		height: 100%;
		border: 1px solid var(--gray-50);
		border-radius: 0px 12px 12px 0;
		background-color: var(--color-white);
	}

	/* "Шапка" панели с табами */
	.message-panel__head {
		border-bottom: 1px solid var(--gray-50);
	}

	/* ============================================= */
	/* Content Area & States               */
	/* ============================================= */

	/* Контейнер активного чата */
	.active-chat {
		background-color: var(--color-brand-dark-10);
	}

	.active-chat__container {
		padding: 20px;
	}

	/* Плейсхолдер, когда чат не выбран */
	.chat-not-selected {
		color: var(--color-secondary);
	}

	.chat-not-selected svg {
		width: 118px;
		height: 118px;
	}

	/* ============================================= */
	/* Chat Message Block                */
	/* ============================================= */

	/* Базовый блок для одного сообщения */
	.chat-message {
		display: flex;
		gap: 10px;
		align-items: flex-end;
		width: 100%;
	}

	.chat-message__avatar {
		border-radius: 50%;
		width: 40px;
		height: 40px;
		overflow: hidden;
		background-color: var(--color-soft-gray);
	}

	.chat-message__content-text {
		padding: 15px;
		line-height: 145%;
		background-color: var(--color-white);
		border-radius: 12px 12px 12px 0;
		max-width: 75%;
		width: max-content;
		font-size: .875rem;
	}

	/* Модификатор для исходящих сообщений */
	.chat-message--outgoing {
		flex-direction: row-reverse;
	}

	.chat-message--outgoing .chat-message__content {
		align-items: flex-end;
	}

	.chat-message--outgoing .chat-message__content-text {
		background-color: var(--color-brand-dark);
		color: var(--color-white);
		border-radius: 12px 12px 0 12px;
	}


	/* ============================================= */
	/* Action Bar Block                */
	/* ============================================= */

	/* Блок с полем ввода внизу */
	.active-chat__action {
		height: 100px;
		position: sticky;
		bottom: 0;
		left: 0;
	}

	.action-input-box {
		background-color: var(--color-white);
	}

	.action-input-box input {
		padding: 10px;
		border-color: var(--gray-400);
		background-color: var(--color-background-alt);
	}

	.action-input-box input::placeholder {
		font-size: 1rem;
	}

	.action-input-box svg {
		color: var(--color-sub-shade1);
		cursor: pointer;
		transition: color .3s;
	}

	.action-input-box svg:hover {
		color: var(--color-brand-dark);
	}
</style>