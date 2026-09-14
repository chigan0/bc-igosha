import type { Component } from 'vue';

export type CallbackWithArgs = (...args: any[]) => void;

export enum StickerTheme {
	Neutral = 'neutral',
	Info    = 'info',
	Success = 'success',
	Warning = 'warning',
	Danger  = 'danger',
	Pending = 'pending',
}

export interface PageFrameProps {
	enableBreadcrumbs?: boolean 
	breadcrumbsParams?: BreadcrumbsProps | null
}

export interface ConfirmDelOptions {
	title?: string | null;
	autoClose?: boolean;
	callback: CallbackWithArgs;
	args?: any[];
}

export interface ConfirmDelModalExpose {
	confirmDel: (options: ConfirmDelOptions) => void;
}

export interface StatusDotProps {
	status?: boolean;
	tPlaceholder?: string | null;
	fPlaceholder?: string | null;
}

export interface BreadcrumbsProps {
	title?: string | null;
	/** Переопределяет текст справа от шеврона (по умолчанию — activeItem.title из sidebarConfig) */
	location?: string | null;
	description?: string | null;
	singleTitle?: string | null;
	singleTitlePending?: boolean;
	/** Скелетон для строки title → location (пропсы приходят асинхронно — из fetchOne и т.п.) */
	titlePending?: boolean;
	/** Переопределяет иконку слева (по умолчанию — activeItem.icon из sidebarConfig) */
	icon?: Component | null;
}

export interface ActionMenuItem {
	label:     string;
	icon?:     Component;
	onClick:   () => void;
	disabled?: boolean;
}
