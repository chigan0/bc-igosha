import { fileURLToPath, URL } from 'node:url'
import { defineConfig, mergeConfig, type UserConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

const coreAlias = {
	'@core': fileURLToPath(new URL('./src', import.meta.url)),
	'@bibizyanki/bc-vue-ui': fileURLToPath(new URL('./packages/bc-vue-ui', import.meta.url)),
}

export function createCoreViteConfig(overrides: UserConfig = {}) {
	return mergeConfig(
		defineConfig({
			plugins: [vue()],
			resolve: { alias: coreAlias },
		}),
		overrides
	)
}

export default createCoreViteConfig({
	base: '/',
	plugins: [vueDevTools()],
	resolve: {
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url)),
		},
	},
})
