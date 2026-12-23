import { createVitestConfig } from '@joaoffnascimento/ts-toolchain/vitest';

export default createVitestConfig({ coverage: { include: ['src/**/*.ts'], exclude: ['**/index.ts'] } });
