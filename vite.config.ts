import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { bcVueUi } from '@bibizyanki/bc-vue-ui/vite'
import { aliases } from './aliases'
import { bcIgosha } from './config/vite-plugin'
import { bcPreloader } from './config/vite-plugin-preloader'

export default defineConfig({
	root: 'playground/',
	plugins: [vue(), bcVueUi(), bcIgosha(), bcPreloader({ preloaderFreeze: false })],
	resolve: { alias: aliases },
});
