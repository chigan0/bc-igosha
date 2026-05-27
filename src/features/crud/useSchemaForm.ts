import { ref, type Ref } from 'vue';
import { apiAuth, _groupIncrement, _groupDecrement } from '@core/entities/session';
import { parseSchemaToFields, extractSources, type RequestSchema, type FormField } from '@bibizyanki/bc-vue-ui';

export interface SchemaFormOptions {
	group?: string;
}

export function useSchemaForm(
	apiPath: string, 
	method: 'POST' | 'PUT' | 'PATCH' = 'POST', 
	options?: SchemaFormOptions
) {
	const fields: Ref<FormField[]> = ref([]);
	const pending = ref(false);

	const load = async () => {
		pending.value = true;
		if (options?.group) _groupIncrement(options.group);

		try {
			const { data } = await apiAuth.options(apiPath);
			const schema: RequestSchema = data[method]?.request;
			if (!schema) return;

			const sources = extractSources(schema);
			const optionsMap: Record<string, any[]> = {};

			await Promise.all(
				Object.entries(sources).map(async ([key, config]) => {
					const { data: sourceData } = await apiAuth.get(config.url);
					optionsMap[key] = Array.isArray(sourceData) ? sourceData : (sourceData.data ?? []);
				}),
			);

			fields.value = parseSchemaToFields(schema, optionsMap);
			console.log(fields.value)

		} finally {
			pending.value = false;
			if (options?.group) _groupDecrement(options.group);
		}
	};

	return { fields, pending, load };
}
