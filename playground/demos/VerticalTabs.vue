<script setup lang="ts">
	import { UserIcon, Cog6ToothIcon } from '@heroicons/vue/24/outline';
	import { BcVerticalTabs } from '@bibizyanki/bc-vue-ui';
	import type { VerticalTabItem } from '@bibizyanki/bc-vue-ui';

	const tabs: VerticalTabItem[] = [
		{ key: 'profile', label: 'Профиль', icon: UserIcon },
		{
			key: 'settings',
			label: 'Настройки',
			icon: Cog6ToothIcon,
			children: [
				{ key: 'settings-general', label: 'Общие' },
				// lazy — контент не монтируется, пока сюда не зайти хотя бы раз
				{ key: 'settings-security', label: 'Безопасность', lazy: true },
			],
		},
	];
</script>

<template>
	<!-- Без v-model — сам держит активный таб (defaultKey первого уровня по умолчанию).
	     Контент — именованные слоты по key листа (без default-слота с active-key). -->
	<bc-vertical-tabs :tabs="tabs" style="--bc-vt-max-height: 260px;">
		<template #profile>
			<p>Контент вкладки «Профиль».</p>
		</template>
		<template #settings-general>
			<p>Контент вкладки «Общие».</p>
		</template>
		<template #settings-security>
			<p>Контент вкладки «Безопасность» — смонтирован только после первого захода (lazy).</p>
		</template>
	</bc-vertical-tabs>
</template>
