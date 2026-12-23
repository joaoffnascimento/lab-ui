import { cpSync, mkdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const fonts = new URL('dist/styles/fonts/', root);
const FAMILIES = ['instrument-sans', 'jetbrains-mono'];
const SUBSETS = ['latin', 'latin-ext'];

cpSync(new URL('src/styles', root), new URL('dist/styles', root), { recursive: true });
mkdirSync(fonts, { recursive: true });
for (const family of FAMILIES) {
  const source = new URL(`node_modules/@fontsource-variable/${family}/`, root);
  for (const subset of SUBSETS) {
    const file = `${family}-${subset}-wght-normal.woff2`;
    cpSync(new URL(`files/${file}`, source), new URL(file, fonts));
  }
  // The Open Font License has to travel with the files.
  cpSync(new URL('LICENSE', source), new URL(`OFL-${family}.txt`, fonts));
}
