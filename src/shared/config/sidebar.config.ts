import type { SidebarSection } from '@core/shared';

export const SIDEBAR = {
	defaultWidth: "260px",
	miniWidth: "90px",
	localStorageKey: "miniSidebar",
} as const;

export const sidebarConfig: SidebarSection[] = [];