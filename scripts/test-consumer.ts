// Installs the packed tarball in a throwaway Vite project and checks it in a browser under a strict policy.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { chromium, type Page } from '@playwright/test';
import { preview } from 'vite';
import manifest from '../package.json' with { type: 'json' };

const ROOT = resolve(import.meta.dirname, '..');
const TARBALL = `joaoffnascimento-lab-ui-${manifest.version}.tgz`;
const PORT = 4313;

function run(directory: string, command: string, args: string[]): void {
  const result = spawnSync(command, args, { cwd: directory, encoding: 'utf8' });
  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(' ')} failed:\n${result.stdout}${result.stderr}`);
  }
}

function createProject(directory: string): void {
  cpSync(join(ROOT, 'e2e/consumer/fixture'), directory, { recursive: true });
  cpSync(join(ROOT, 'artifacts', TARBALL), join(directory, 'vendor', TARBALL));
  const dependencies = { [manifest.name]: `file:vendor/${TARBALL}` };
  const devDependencies = { vite: manifest.devDependencies.vite };
  const consumer = { name: 'consumer-fixture', private: true, type: 'module', dependencies, devDependencies };
  writeFileSync(join(directory, 'package.json'), `${JSON.stringify(consumer, null, 2)}\n`);
  run(directory, 'pnpm', ['install', '--prefer-offline']);
  run(directory, 'pnpm', ['exec', 'vite', 'build']);
}

async function inspect(page: Page) {
  await page.evaluate('document.fonts.ready');
  const button = page.getByRole('button', { name: 'Play' });
  const style = await button.evaluate((node) => {
    const { backgroundColor, borderTopLeftRadius, fontFamily } = getComputedStyle(node);
    return `${backgroundColor} | ${borderTopLeftRadius} | ${fontFamily.split(',')[0]}`;
  });
  const fonts = await page.evaluate(
    "[...document.fonts].filter((font) => font.status === 'loaded').map((font) => font.family).sort().join()",
  );
  await button.click();
  const toast = await page.getByRole('status').textContent();
  return { style, fonts: String(fonts), toast };
}

async function check(directory: string): Promise<string[]> {
  const server = await preview({ root: directory, preview: { port: PORT, strictPort: true }, logLevel: 'silent' });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const problems: string[] = [];
  const origin = `http://localhost:${PORT}`;
  page.on('console', (message) => problems.push(`console: ${message.text()}`));
  page.on('pageerror', (error) => problems.push(`error: ${error.message}`));
  page.on('request', (request) => {
    if (!request.url().startsWith(origin)) {
      problems.push(`request to another origin: ${request.url()}`);
    }
  });
  await page.goto(origin);
  const found = await inspect(page);
  await browser.close();
  await server.close();
  return [...problems, ...compare(found)];
}

function compare(found: Awaited<ReturnType<typeof inspect>>): string[] {
  const expected = {
    style: 'rgb(255, 140, 66) | 999px | "Instrument Sans Variable"',
    fonts: 'Instrument Sans Variable,JetBrains Mono Variable',
    toast: 'Playing',
  };
  return Object.entries(expected)
    .filter(([key, value]) => found[key as keyof typeof found] !== value)
    .map(([key, value]) => `${key}: expected "${value}", found "${found[key as keyof typeof found]}"`);
}

async function main(): Promise<void> {
  if (!existsSync(join(ROOT, 'artifacts', TARBALL))) {
    throw new Error(`artifacts/${TARBALL} is missing: run "pnpm pack:tarball" first.`);
  }
  const directory = mkdtempSync(join(tmpdir(), 'lab-ui-consumer-'));
  try {
    createProject(directory);
    const problems = await check(directory);
    process.stdout.write(problems.length === 0 ? 'consumer check passed\n' : `${problems.join('\n')}\n`);
    process.exitCode = problems.length === 0 ? 0 : 1;
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

await main();
