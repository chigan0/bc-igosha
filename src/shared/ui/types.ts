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
	title: string;
	sub?: string | null | undefined;
}

export interface ActionMenuItem {
	label:     string;
	icon?:     Component;
	onClick:   () => void;
	disabled?: boolean;
}
