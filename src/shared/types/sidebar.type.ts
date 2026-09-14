// src/types/sidebar.ts
import type { Component } from 'vue';

export interface SidebarItem {
	title: string;
	icon: Component;
	to: string;
	permission?: string | string[];
}

export interface SidebarSection {
	title?: string;
	items: SidebarItem[];
}

interface SecondarySidebarItemBase {
	label: string;
}

/** Дискриминированный union — ровно одно из двух, не оба сразу и не ни одного. */
export type SecondarySidebarItem = SecondarySidebarItemBase & (
	| { /** Режим "роутер" — обычный переход по ссылке. */ to: string; key?: never }
	| { /** Режим "триггер" — без навигации, ставит useSecondaryTab().activeTab = key. */ key: string; to?: never }
);

export interface SecondarySidebarConfig {
	title?: string;
	items: SecondarySidebarItem[];
}