import { defineConfig } from "vitest/config"
import vue from '@vitejs/plugin-vue'
import { bcVueUi } from '@bibizyanki/bc-vue-ui/vite'
import { aliases } from './aliases'
import { bcIgosha } from './config/vite-plugin'

export default defineConfig({
	plugins: [vue(), bcVueUi(), bcIgosha()],
	resolve: { alias: aliases },
    test:{
        globals: false,
        include: [ "tests/**/*.test.ts" ],
        coverage: {
            provider: "v8",
            include: ["src/**/*.{ts,vue}"],
            exclude: [
                "src/**/index.ts",    // баррели — только реэкспорт
                "src/**/types.ts",    // только типы, рантайма нет
                "src/**/*.type.ts",
                "src/**/*.types.ts",
                "src/**/*.vue",       // компонентных тестов пока нет
            ],
            reporter: ["text", "html"],
        }
    }
});
