import { ref, computed, type Ref } from "vue";
import { apiAuth, useRequest, type RequestError } from "@core/entities/session";

// ===== Types =====

export enum CrudMethod {
	FetchAll = 'fetchAll',
	FetchOne = 'fetchOne',
	Create   = 'create',
	Update   = 'update',
	Remove   = 'remove',
}

export interface MethodConfig {
	permissions?: string[];
	path?: string;
}

export interface CrudOptions<T> {
	apiPath: string;
	entity: string;
	skipPermissions?: boolean;
	/** Анонимные эндпоинты (без access_token) — пропускает ожидание загрузки
	 *  профиля пользователя, см. RequestOptions.skipAuth в useRequest. */
	skipAuth?: boolean;
	mapItem?: (raw: any) => T;
	onError?: (error: RequestError) => void;
	methods?: Partial<Record<CrudMethod, MethodConfig>> & Record<string, MethodConfig>;
	group?: string;
}

type QueryParams = Record<string, unknown>;

// ===== Composable =====

export function useCrud<T extends { uuid: string }, TList extends { uuid: string } = T, TCreate = Record<string, unknown>, TUpdate = Partial<TCreate>>(options: CrudOptions<T>) {
	const { apiPath, entity, skipPermissions = false, skipAuth = false, mapItem, onError, methods = {}, group } = options;
	const { request, error, errorStatus, clearError, checkPermission } = useRequest();

	// ===== Default method configs =====
	const defaultConfigs: Record<string, MethodConfig> = skipPermissions
		? {}
		: {
			[CrudMethod.FetchAll]: { permissions: [`${entity}:view_all`] },
			[CrudMethod.FetchOne]: { permissions: [`${entity}:view`] },
			[CrudMethod.Create]:   { permissions: [`${entity}:create`] },
			[CrudMethod.Update]:   { permissions: [`${entity}:update`] },
			[CrudMethod.Remove]:   { permissions: [`${entity}:delete`] },
		};

	const getConfig = (method: string): MethodConfig => ({
		...defaultConfigs[method],
		...methods[method],
	});

	const getPath = (method: string): string => getConfig(method).path ?? apiPath;

	// ===== State =====
	const rows: Ref<TList[]> = ref([]);
	const pagination = ref<{ totalItems: number; totalPages: number; currentPage: number } | null>(null);

	const fetchPending = ref(false);
	const fetchOnePending = ref(false);
	const createPending = ref(false);
	const updatePending = ref(false);
	const removePending = ref(false);

	const pending = computed(() =>
		fetchPending.value ||
		fetchOnePending.value ||
		createPending.value ||
		updatePending.value ||
		removePending.value
	);

	// ===== Permissions =====
	const methodCan = (method: string): boolean => {
		const config = getConfig(method);
		return checkPermission(config.permissions);
	};

	const canFetchAll = computed(() => methodCan(CrudMethod.FetchAll));
	const canFetchOne = computed(() => methodCan(CrudMethod.FetchOne));
	const canCreate   = computed(() => methodCan(CrudMethod.Create));
	const canUpdate   = computed(() => methodCan(CrudMethod.Update));
	const canRemove   = computed(() => methodCan(CrudMethod.Remove));

	const canDo = (method: string): boolean => methodCan(method);

	// ===== Helpers =====
	const resolve = (raw: any): T => {
		const item = raw.data ?? raw;
		return mapItem ? mapItem(item) : item;
	};

	const resolveList = (raw: any): TList[] => {
		const list = Array.isArray(raw) ? raw : (raw.data ?? raw);
		return mapItem ? list.map(mapItem) : list;
	};

	const methodRequest = <R>(
		method: string,
		pendingRef: Ref<boolean>,
		fn: () => Promise<R>,
		fallback: R,
	) => request(pendingRef, fn, fallback, {
		permission: getConfig(method).permissions,
		onError,
		group,
		skipAuth,
	});

	// ===== CRUD =====

	const fetchAll = (params?: QueryParams) =>
		methodRequest(CrudMethod.FetchAll, fetchPending, async () => {
			console.log(params)

			const { data } = await apiAuth.get(getPath(CrudMethod.FetchAll), { params });
			rows.value = resolveList(data);
			pagination.value = data?.meta ?? null;
			return rows.value;
		}, [] as TList[]);

	const fetchOne = (uuid: string, params?: QueryParams) =>
		methodRequest(CrudMethod.FetchOne, fetchOnePending, async () => {
			const { data } = await apiAuth.get(`${getPath(CrudMethod.FetchOne)}${uuid}/`, { params });
			return resolve(data);
		}, null as T | null);

	const create = (payload: TCreate, params?: QueryParams) =>
		methodRequest(CrudMethod.Create, createPending, async () => {
			const { data } = await apiAuth.post(getPath(CrudMethod.Create), payload, { params });
			const created = resolve(data);
			rows.value.unshift(created as unknown as TList);
			return created;
		}, null as T | null);

	const update = (uuid: string, changes: TUpdate, params?: QueryParams) =>
		methodRequest(CrudMethod.Update, updatePending, async () => {
			const { data } = await apiAuth.patch(`${getPath(CrudMethod.Update)}${uuid}/`, changes, { params });
			const updated = resolve(data);
			const idx = rows.value.findIndex(r => r.uuid === uuid);
			if (idx !== -1) rows.value[idx] = updated as unknown as TList;
			return updated;
		}, null as T | null);

	const remove = (uuid: string, params?: QueryParams) =>
		methodRequest(CrudMethod.Remove, removePending, async () => {
			await apiAuth.delete(`${getPath(CrudMethod.Remove)}${uuid}/`, { params });
			rows.value = rows.value.filter(r => r.uuid !== uuid);
			return true;
		}, false);

	return {
		rows,
		pagination,
		error,
		errorStatus,
		pending,
		fetchPending,
		fetchOnePending,
		createPending,
		updatePending,
		removePending,
		clearError,

		fetchAll,
		fetchOne,
		create,
		update,
		remove,

		canFetchAll,
		canFetchOne,
		canCreate,
		canUpdate,
		canRemove,
		canDo,
	};
}