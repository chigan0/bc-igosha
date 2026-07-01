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