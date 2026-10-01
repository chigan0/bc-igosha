export interface BaseStore{
	pending: boolean;
	errorState: boolean;
	error: string | null;
}

export type NullableString = string | null;
export type UUID = string;
export type NullableBoolean = string | boolean;


