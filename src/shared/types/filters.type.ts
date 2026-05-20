export type SelectFilter = {
	widget: 'select';
	lookups: string[];
	choices: { value: string; label: string }[];
	label: string;
	priority: 'high' | 'low';
};

export type AsyncSelectFilter = {
	widget: 'async-select';
	lookups: string[];
	source: string;
	value_key: string;
	label_key: string;
	label: string;
	priority: 'high' | 'low';
};

export type InputFilter = {
	widget: 'input';
	lookups: string[];
	label: string;
	priority: 'high' | 'low';
};

export type FilterField = SelectFilter | AsyncSelectFilter | InputFilter;
export type FiltersSchema = Record<string, FilterField>;
export type NormalizedFilters = Record<string, SelectFilter | InputFilter>;
