<script setup lang="ts">
	import { ref, computed } from 'vue';
	import { useUserStore } from '@/entities/session';
	import { usePermissions } from '@/entities/session';
	import { BcBtn, BcCheckbox } from '@/shared/ui';

	const user = useUserStore();
	const { can, canAny, canAll, isSuperUser } = usePermissions();

	// Все тестовые permissions
	const allPerms = [
		'roles:read', 'roles:create', 'roles:update', 'roles:delete',
		'users:read', 'users:create', 'users:update', 'users:delete',
		'tickets:read', 'tickets:create', 'tickets:update', 'tickets:delete',
	];

	// Текущие permissions в store (можно переключать)
	const activePerms = ref<string[]>([...user.permissions]);
	const superUser = ref(user.isSuperuser);

	// Синхронизация с store
	const applyPerms = () => {
		user.permissions = [...activePerms.value];
		user.isSuperuser = superUser.value;
	};

	// Применяем при изменении
	const togglePerm = (perm: string) => {
		const idx = activePerms.value.indexOf(perm);
		if (idx === -1) activePerms.value.push(perm);
		else activePerms.value.splice(idx, 1);
		applyPerms();
	};

	const toggleSuperUser = () => {
		superUser.value = !superUser.value;
		applyPerms();
	};

	// Группировка по entity
	const entities = computed(() => {
		const map = new Map<string, string[]>();
		for (const p of allPerms) {
			const [entity] = p.split(':');
			if (!map.has(entity)) map.set(entity, []);
			map.get(entity)!.push(p);
		}
		return map;
	});
</script>

<template>
	<div class="flex-col gap-48">

		<!-- Панель управления правами -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>Управление правами (тест)</h4>
				<p class="color-secondary font-0d875">
					Переключай права и superuser — UI ниже обновляется в реальном времени.
					Это меняет store напрямую.
				</p>
			</div>

			<div class="playground-card flex-col gap-16">
				<div class="flex-y-center gap-12">
					<bc-checkbox :model-value="superUser" @update:model-value="toggleSuperUser" label="SuperUser (все права)" />
				</div>

				<div class="perm-grid">
					<div v-for="[entity, perms] in entities" :key="entity" class="flex-col gap-8">
						<h5 class="font-600" style="text-transform: uppercase;">{{ entity }}</h5>
						<div v-for="perm in perms" :key="perm" class="flex-y-center gap-8">
							<bc-checkbox
								:model-value="activePerms.includes(perm)"
								@update:model-value="togglePerm(perm)"
								:label="perm.split(':')[1]"
								:disabled="superUser"
							/>
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- usePermissions() тест -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>usePermissions() — результаты</h4>
				<p class="color-secondary font-0d875">
					Реактивные проверки <code>can()</code>, <code>canAny()</code>, <code>canAll()</code>.
				</p>
			</div>

			<div class="playground-card">
				<table class="perm-table">
					<thead>
						<tr>
							<th>Проверка</th>
							<th>Результат</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td><code>can('roles:read')</code></td>
							<td :class="can('roles:read') ? 'perm-yes' : 'perm-no'">{{ can('roles:read') }}</td>
						</tr>
						<tr>
							<td><code>can('roles:create')</code></td>
							<td :class="can('roles:create') ? 'perm-yes' : 'perm-no'">{{ can('roles:create') }}</td>
						</tr>
						<tr>
							<td><code>can('roles:delete')</code></td>
							<td :class="can('roles:delete') ? 'perm-yes' : 'perm-no'">{{ can('roles:delete') }}</td>
						</tr>
						<tr>
							<td><code>canAny('users:create', 'users:delete')</code></td>
							<td :class="canAny('users:create', 'users:delete') ? 'perm-yes' : 'perm-no'">{{ canAny('users:create', 'users:delete') }}</td>
						</tr>
						<tr>
							<td><code>canAll('users:create', 'users:delete')</code></td>
							<td :class="canAll('users:create', 'users:delete') ? 'perm-yes' : 'perm-no'">{{ canAll('users:create', 'users:delete') }}</td>
						</tr>
						<tr>
							<td><code>isSuperUser</code></td>
							<td :class="isSuperUser ? 'perm-yes' : 'perm-no'">{{ isSuperUser }}</td>
						</tr>
					</tbody>
				</table>
			</div>
		</section>

		<!-- v-can директива тест -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>Директива v-can</h4>
				<p class="color-secondary font-0d875">
					Элементы скрываются/показываются через <code>v-can</code>.
					Переключай права выше и смотри.
				</p>
			</div>

			<div class="playground-card flex-col gap-12">
				<div class="flex gap-8 flex-wrap">
					<bc-btn v-can="'roles:create'" class="btn-sm btn-primary">
						v-can="roles:create"
					</bc-btn>
					<bc-btn v-can="'roles:update'" class="btn-sm btn-primary">
						v-can="roles:update"
					</bc-btn>
					<bc-btn v-can="'roles:delete'" class="btn-sm" style="background: #DC2626; color: #fff;">
						v-can="roles:delete"
					</bc-btn>
				</div>

				<div class="flex gap-8 flex-wrap">
					<div v-can.any="['users:create', 'users:update']" class="perm-tag perm-tag--blue">
						v-can.any="['users:create', 'users:update']"
					</div>
					<div v-can.all="['tickets:read', 'tickets:create']" class="perm-tag perm-tag--green">
						v-can.all="['tickets:read', 'tickets:create']"
					</div>
				</div>

				<p class="font-0d875 color-secondary">
					Если ничего не видно — значит у текущего пользователя нет соответствующих прав.
				</p>
			</div>
		</section>

		<!-- Debug: store state -->
		<section class="flex-col gap-16">
			<div class="flex-col gap-4">
				<h4>Store state</h4>
			</div>
			<details class="playground-details" open>
				<summary>user store</summary>
				<pre>{{ JSON.stringify({ is_superuser: user.isSuperuser, permissions: user.permissions }, null, 2) }}</pre>
			</details>
		</section>

	</div>
</template>

<style scoped>
	.playground-card {
		background: #fff;
		border: 1px solid #e5e7eb;
		border-radius: 16px;
		padding: 24px;
	}

	.playground-details {
		background: #f9fafb;
		border-radius: 8px;
		padding: 12px 16px;
		font-size: 0.8125rem;
	}

	.playground-details summary {
		cursor: pointer;
		font-weight: 500;
		color: #6b7280;
	}

	.playground-details pre {
		margin-top: 8px;
		font-size: 0.75rem;
		color: #374151;
	}

	.perm-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
		gap: 20px;
	}

	.perm-table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.875rem;
	}

	.perm-table th,
	.perm-table td {
		padding: 10px 12px;
		text-align: left;
		border-bottom: 1px solid #e5e7eb;
	}

	.perm-table th {
		font-weight: 600;
		color: #374151;
	}

	.perm-yes {
		color: #059669;
		font-weight: 600;
	}

	.perm-no {
		color: #dc2626;
		font-weight: 600;
	}

	.perm-tag {
		padding: 6px 14px;
		border-radius: 8px;
		font-size: 0.8125rem;
		font-weight: 500;
	}

	.perm-tag--blue {
		background: #DBEAFE;
		color: #1D4ED8;
	}

	.perm-tag--green {
		background: #D1FAE5;
		color: #065F46;
	}
</style>
