export type EntityItem = string | number | boolean;
export type Item = Record<string, any>;

export interface Head{
	placeholder?: string;
	ignore?: boolean;
	resolver?: (item: any) => any;
}

export type EntityParams = Record<string, Head> 

export interface EntityProps{
	title: string;
	params: EntityParams;
	items: Item;
	isEditable?: boolean;
	isDeletable?: boolean;
	defaultPlaceholder?: string
}
