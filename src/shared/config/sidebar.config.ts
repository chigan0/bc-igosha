import type { SidebarSection } from '@/shared';
import i18n from '@/shared/lib/i18n';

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

import {
	HomeIcon,
	BeakerIcon,
	ChatBubbleLeftRightIcon,
} from '@heroicons/vue/24/outline';

const t = i18n.global.t;

export const sidebarConfig: SidebarSection[] = [
	{
		items: [
			{
				get title() { return t('shared.sidebarHome') },
				icon: HomeIcon,
				to: '/home',
			},
		],
	},

	{
		items: [
			{
				get title() { return t('shared.sidebarChat') },
				icon: ChatBubbleLeftRightIcon,
				to: '/chat',
			},
		],
	},
];