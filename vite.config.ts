import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import vue from '@vitejs/plugin-vue';
import { pagesApiPlugin } from './functions/viteApiPlugin';
import { themeAssetPackagesPlugin } from './build/themeAssetPackages';

const __dirname = dirname(fileURLToPath(import.meta.url));

function appVersionPlugin(version: string): Plugin {
  return {
    name: 'app-version',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: JSON.stringify({ version }),
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const version = process.env.CF_PAGES_COMMIT_SHA || randomUUID();
  return {
    define: {
      __APP_VERSION__: JSON.stringify(version),
    },
    resolve: {
      alias: {
        'mingyu-v2/meta': resolve(__dirname, 'vendor/mingyu-v2/meta.js'),
        'mingyu-v2/location': resolve(__dirname, 'vendor/mingyu-v2/location.js'),
        'mingyu-v2/calendar': resolve(__dirname, 'vendor/mingyu-v2/calendar.js'),
        'mingyu-v2/terms': resolve(__dirname, 'vendor/mingyu-v2/terms.js'),
        'mingyu-v2/decks': resolve(__dirname, 'vendor/mingyu-v2/decks.js'),
        'mingyu-v2/range': resolve(__dirname, 'vendor/mingyu-v2/range.js'),
        'mingyu-v2': resolve(__dirname, 'vendor/mingyu-v2/index.js'),
      },
    },
    plugins: [
      pagesApiPlugin(loadEnv(mode, process.cwd(), '')),
      vue(),
      appVersionPlugin(version),
      themeAssetPackagesPlugin(mode === 'android'),
    ],
    worker: {
      format: 'es',
    },
    build: {
      // 保留旧版 Android WebView 的 JavaScript 语法兼容；CSS 不做全局降级改写。
      target: 'chrome79',
      rollupOptions: {
        output: {
          entryFileNames: 'assets/app-[hash].js',
          manualChunks(id) {
            const path = id.replace(/\\/g, '/');
            if (path.includes('/node_modules/vue/') || path.includes('/node_modules/@vue/')) return 'vendor-vue';
            if (path.includes('/node_modules/lucide-vue-next/')) return 'vendor-icons';
            if (path.includes('/vendor/mingyu-v2/location')) return 'mingyu-location';
            if (path.includes('/vendor/mingyu-v2/terms')) return 'mingyu-terms';
            if (path.includes('/vendor/mingyu-v2/calendar')) return 'mingyu-calendar';
            if (path.includes('/vendor/mingyu-v2/decks')) return 'mingyu-decks';
            return undefined;
          },
        },
      },
    },
  };
});
