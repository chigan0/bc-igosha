import { HomeIcon, Squares2X2Icon } from '@heroicons/vue/24/outline';
import { bootstrap } from '@core/bootstrap';
import { SIDEBAR } from '@core/shared/config';
import Home from './pages/Home.vue';
import UiKit from './pages/UiKit.vue';

// SIDEBAR.defaultWidth = "500px";

bootstrap({
	routes: [
		{ path: '/home', name: 'Home', component: Home, meta: { requiresAuth: false } },
		{
			path: '/ui', name: 'UiKit', component: UiKit,
			meta: {
				requiresAuth: false,
				// Триггер-режим: клик не навигирует, ставит useSecondaryTab().activeTab,
				// UiKit.vue сам решает что с этим делать (см. её script).
				secondarySidebar: {
					title: 'Разделы',
					items: [
						{ label: 'Кнопки', key: 'buttons' },
						{ label: 'Поля ввода', key: 'input' },
						{ label: "Выпадающий список", key: "dropdown" },
						{ label: "Табы", key: "tabs" },
						{ label: "Модалка", key: "modal" },
						{ label: "Таблица", key: "table" },
						{ label: "Текст", key: "text" },
						{ label: "Пустое состояние", key: "empty-placeholder" },
						{ label: "Скелетон", key: "skeleton" },
						{ label: "Чекбокс", key: "checkbox" },
						{ label: "Тумблер", key: "toggle" },
						{ label: "Многострочное поле", key: "textarea" },
						{ label: "Загрузка файлов", key: "file-upload" },
						{ label: "Алерт", key: "alert" },
						{ label: "Список label/value", key: "label-list" },
						{ label: "Вертикальные табы", key: "vertical-tabs" },
						{ label: "Аккордеон", key: "accordion" },
						{ label: "На главнную", to: "/home" }
					],
				},
			},
		},
	],
	defaultRedirect: '/home',
	app: {
		name: 'bc-igosha dev',
		brand: 'bc-igosha',
		// preloaderText: "Firkan\n"
	},
	sidebarSections: [
		{
			items: [
				{ title: 'Главная', icon: HomeIcon, to: '/home' },
				{ title: 'UI Kit', icon: Squares2X2Icon, to: '/ui' },
			],
		},
	],
});
