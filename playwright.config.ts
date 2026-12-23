import { createPlaywrightConfig } from '@joaoffnascimento/ts-toolchain/playwright';
import { defineConfig } from '@playwright/test';

const port = Number(process.env.WEB_PORT ?? 4310);
const url = `http://localhost:${port}`;

const base = createPlaywrightConfig({
  baseURL: url,
  webServer: { command: 'pnpm exec vite preview showcase', url, reuseExistingServer: false },
});

export default defineConfig(base, { testDir: 'e2e/showcase' });
