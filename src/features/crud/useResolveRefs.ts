import { apiAuth, usePermissions } from '@core/entities/session';

export interface RefConfig<K extends string = string> {
	/** Поле-ссылка в записи — id (string) или массив id */
	field: string;
	/** Куда положить резолвнутые данные */
	target: K;
	/** Базовый путь, запрос идёт `${source}${id}/` */
	source: string;
	/** Право(а), нужные для резолва этого конфига. Нет права — запрос вообще не уходит,
	 *  сразу fallback всем затронутым записям (как при onError: 'default'). */
	permission?: string | string[];
	/** 'throw' роняет весь resolve() при ошибке одного id; 'default' подставляет fallback только
	 *  для затронутых записей, остальное резолвится как обычно. По умолчанию 'default'. */
	onError?: 'throw' | 'default';
	/** Значение target при onError: 'default' (и когда у записи вообще нет ссылки, и когда нет прав). По умолчанию null. */
	fallback?: unknown;
	/** Максимум параллельных запросов на уникальные id этого конфига. По умолчанию 10. */
	concurrency?: number;
}

async function resolveConfig<T extends Record<string, any>>(records: T[], config: RefConfig): Promise<T[]> {
	const { field, target, source, permission, onError = 'default', fallback = null, concurrency = 10 } = config;

	if (permission) {
		const { can, canAll } = usePermissions();
		const allowed = Array.isArray(permission) ? canAll(...permission) : can(permission);
		if (!allowed) return records.map((record) => ({ ...record, [target]: fallback }));
	}

	// Уникальные id по всем записям — дедуп, чтобы одинаковые ссылки не долетали до бэка повторно
	const ids = new Set<string>();
	for (const record of records) {
		const raw = record[field];
		if (raw == null) continue;
		if (Array.isArray(raw)) raw.forEach((id) => id != null && ids.add(String(id)));
		else ids.add(String(raw));
	}

	const idList = [...ids];
	const resolved = new Map<string, unknown>();

	for (let i = 0; i < idList.length; i += concurrency) {
		const chunk = idList.slice(i, i + concurrency);

		const results = await Promise.all(
			chunk.map(async (id) => {
				try {
					const { data } = await apiAuth.get(`${source}${id}/`);
					return { id, value: data?.data ?? data };
				} catch (err) {
					if (onError === 'throw') throw err;
					console.warn(`[useResolveRefs] failed to resolve "${field}" -> "${source}" for id "${id}"`, err);
					return { id, value: fallback };
				}
			}),
		);

		for (const { id, value } of results) resolved.set(id, value);
	}

	return records.map((record) => {
		const raw = record[field];
		if (raw == null) return { ...record, [target]: fallback };

		const value = Array.isArray(raw)
			? raw.map((id) => resolved.get(String(id)))
			: resolved.get(String(raw));

		return { ...record, [target]: value };
	});
}

export function useResolveRefs() {
	// Перегрузки:
	// 1) один RefConfig<K> + явный R (resolve<T, R>(data, config)) — сильная типизация,
	//    результат: T & Record<K, R | null>, K выводится из config.target автоматически.
	// 2) массив конфигов — типизация слабее (T как есть), несколько разных R сразу
	//    компактно не выразить, не стоит усложнять ради редкого кейса.
	async function resolve<T extends Record<string, any>, R = unknown, K extends string = string>(
		data: T,
		config: RefConfig<K>,
	): Promise<T & Record<K, R | null>>;
	async function resolve<T extends Record<string, any>, R = unknown, K extends string = string>(
		data: T[],
		config: RefConfig<K>,
	): Promise<(T & Record<K, R | null>)[]>;
	async function resolve<T extends Record<string, any>>(data: T, configs: RefConfig[]): Promise<T>;
	async function resolve<T extends Record<string, any>>(data: T[], configs: RefConfig[]): Promise<T[]>;
	// Фолбэк — когда конфиг(и) статически типизированы как union (например, опция
	// resolveRefs у useCrud), и TS не может выбрать один из более узких перегрузок выше.
	async function resolve<T extends Record<string, any>>(data: T, configs: RefConfig | RefConfig[]): Promise<T>;
	async function resolve<T extends Record<string, any>>(data: T[], configs: RefConfig | RefConfig[]): Promise<T[]>;
	async function resolve(
		data: Record<string, any> | Record<string, any>[],
		configs: RefConfig | RefConfig[],
	): Promise<any> {
		const isArrayInput = Array.isArray(data);
		const records = isArrayInput ? data : [data];
		const configList = Array.isArray(configs) ? configs : [configs];

		// Конфиги резолвятся параллельно между собой
		const perConfigResults = await Promise.all(
			configList.map((config) => resolveConfig(records, config)),
		);

		// Мёржим target-поля каждого конфига обратно на исходные записи, по индексу
		const merged = records.map((record, i) => {
			let out = record;
			for (const result of perConfigResults) out = { ...out, ...result[i] };
			return out;
		});

		return isArrayInput ? merged : merged[0];
	}

	return { resolve };
}
