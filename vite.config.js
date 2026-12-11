import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  plugins: [react({ jsxImportSource: '@krotra/i18n' }), {
    name: 'keep-local-language-runtime-in-source',
    configResolved(config) {
      // The React plugin auto-includes its JSX runtime for dependency bundling.
      // This runtime is application source and must share the app's contexts.
      config.optimizeDeps.include = config.optimizeDeps.include.filter((dependency) => !dependency.startsWith('@krotra/i18n'));
    },
  }],
  resolve: { alias: { '@krotra/i18n': fileURLToPath(new URL('./src/i18n', import.meta.url)) } },
  optimizeDeps: { exclude: ['@krotra/i18n/jsx-runtime', '@krotra/i18n/jsx-dev-runtime'] },
  server: { port: 5174 },
});
