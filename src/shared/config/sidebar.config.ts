import type { SidebarSection } from '@core/shared';

export const SIDEBAR = {
	defaultWidth: "280px",
	miniWidth: "90px",
	localStorageKey: "miniSidebar",
	style: {
		activeColor: "#9296E3",
		activeBg: "#9296E31A",
		hoverBg: "rgba(255, 255, 255, .1)",
		dividerColor: "rgba(255, 255, 255, .1)",
		transitionDuration: ".3s",
		itemPadding: "10px 6px",
		iconSize: "20px",
		fontSize: ".875rem",
		sectionGap: "32px",
		itemGap: "4px",
	},
} as const;

export const sidebarConfig: SidebarSection[] = [];