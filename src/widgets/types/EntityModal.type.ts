export interface EntityModalProps<T extends object> {
	items?: T[] | T;
	default?: T;
	isLoading?: boolean
}

export interface EntityModalControls {
	close: () => void;
	setError: (state: boolean, errorMsg: string, autoHideMs?: number) => void;
}

export interface Payload<T> {
	data: T[]; 
	controls: EntityModalControls;
}

export interface EntityModalEmit<T = any> {
	(e: 'entity-create', payload: Payload<T>): void;
	(e: 'entity-change', payload: Payload<T>): void;
}

export interface EntityModalExpose {  
	open: () => void;
	edit: (data: any) => void;
}
