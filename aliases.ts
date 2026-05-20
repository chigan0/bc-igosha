import { fileURLToPath, URL } from 'node:url'

export const aliases = {
	'@core': fileURLToPath(new URL('./src', import.meta.url)),
	'@bibizyanki/bc-vue-ui': fileURLToPath(new URL('./packages/bc-vue-ui', import.meta.url)),
}
