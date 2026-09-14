import { fileURLToPath, URL } from 'node:url'

export const aliases = {
	'@core': fileURLToPath(new URL('./src', import.meta.url))
}
