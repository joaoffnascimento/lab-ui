import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  // The polyfill is an inline script, which the security policy of the page refuses.
  build: { modulePreload: { polyfill: false } },
  preview: { port: Number(process.env.WEB_PORT ?? 4310), strictPort: true },
});
