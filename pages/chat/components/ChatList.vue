<script setup lang="ts">
	import { Skeleton } from '@/shared/ui';
</script>

<template>
	<div class="chat-list shrink-0 flex-col">
		<div class="chat-list__search chat-head-box">
			<input type="text" class="w-100" placeholder="Поиск">
		</div>
		
		<ul class="chat-list__items flex-col gap-4">
			<skeleton tag="li" class="chat-list__item flex-between-y-center prose c-pointer">
				<div class="flex-col gap-6">
					<span class="font-0d75">№ 1466</span>
					<p class="font-0d875">+7 707 123 45 67</p>
				</div>

				<time datetime="15:52" class="font-0d75">11:38</time>
			</skeleton>

			<li class="chat-list__item flex-between-y-center prose c-pointer active">
				<div class="flex-col gap-6">
					<span class="font-0d75">№ 998366</span>
					<p class="font-0d875">+7 707 666 66 33</p>
				</div>

				<time datetime="15:52" class="font-0d75">15:52</time>
			</li>

			<li class="chat-list__item flex-between-y-center prose c-pointer">
				<div class="flex-col gap-6">
					<span class="font-0d75">№ 666333</span>
					<p class="font-0d875">+7 707 444 66 66</p>
				</div>

				<time datetime="15:52" class="font-0d75">16:52</time>
			</li>

			<li class="chat-list__item flex-between-y-center prose c-pointer error">
				<div class="flex-col gap-6">
					<span class="font-0d75">№ 998366</span>
					<p class="font-0d875">+7 707 666 66 33</p>
				</div>

				<time datetime="15:52" class="font-0d75">15:52</time>
			</li>
		</ul>
	</div>
</template>

<style scoped>
	.chat-list{
		width: 410px;
		height: 100%;
		border: 1px solid var(--gray-50);
		border-right: 0;
		border-radius: 12px 0 0 12px;
		background-color: var(--color-white);
	}

	.chat-list__search{
		position: sticky;
		top: 0;
		left: 0;
		border-bottom: 1px solid var(--gray-50);
	}

	.chat-list__search > input{
		padding: 10px;
	}

	/* Chat items */
	.chat-list__items{
		padding: 0 10px;
	}

	.chat-list__item{
		padding: 16px 20px;
		border-radius: 12px;
		transition: background-color .3s, border .3s;

		&:hover{
			background-color: var(--gray-50);
		}
	}

	.active{
		background-color: var(--gray-50);
	}

	.focus{
		border-left: 3px solid var(--color-success);
		border-radius: 0 12px 12px 0;
	}

	.error{
		background: linear-gradient(90deg, rgba(227, 74, 74, 0.1) 0%, rgba(238, 242, 244, 0) 100%);
		border-left: 3px solid #E34A4A;
		border-radius: 0 12px 12px 0;
	}

	:is(.focus, .error){
		&:hover{
			background-color: unset;
		}
	}	
</style>