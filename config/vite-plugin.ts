import type { Plugin, UserConfig } from 'vite';
import pkg from '../package.json' with { type: 'json' };

const PKG = 'bc-igosha';

/**
 * Пиры, которые обязаны существовать в одном экземпляре у хоста и у core —
 * иначе provide/inject, реактивность и переводы ломаются («two copies of Vue»).
 */
const DEDUPE = ['vue', 'vue-router', 'pinia', 'vue-i18n', '@heroicons/vue'];

export interface BcIgoshaOptions {
	/** Доп. пакеты для dedupe (если хост отдаёт core что-то сверх стандартных пиров). */
	dedupe?: string[];
	/** true — хост под SSR (Nuxt / vite-ssr): core нельзя externalize, только транспилировать. */
	ssr?: boolean;
}

/**
 * Vite-плагин интеграции `bc-igosha`.
 *
 * Core потребляется как исходник (`.ts` / `.vue`, без сборки), поэтому хосту нужно:
 *  - дедупнуть общие пиры — один Vue на всех;
 *  - НЕ префбандлить core (`optimizeDeps` ломает `.vue` внутри зависимости);
 *  - под SSR — не выносить core во `ssr.external`.
 *
 * ```ts
 * // vite.config.ts хоста
 * import vue from '@vitejs/plugin-vue'
 * import { bcIgosha } from 'bc-igosha/vite'
 *
 * export default defineConfig({
 *   plugins: [vue(), bcIgosha()],
 * })
 * ```
 */
export function bcIgosha(options: BcIgoshaOptions = {}): Plugin {
	const dedupe = [...DEDUPE, ...(options.dedupe ?? [])];

	return {
		name: 'bc-igosha:integration',

		config(): UserConfig {
			const cfg: UserConfig = {
				resolve: { dedupe },
				optimizeDeps: { exclude: [PKG] },
				define: { __BC_IGOSHA_VERSION__: JSON.stringify(pkg.version) },
			};

			if (options.ssr) {
				cfg.ssr = { noExternal: [PKG] };
			}

			return cfg;
		},
	};
}

export default bcIgosha;
