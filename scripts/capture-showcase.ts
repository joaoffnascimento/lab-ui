// Photographs every section and screen of the showcase, in both themes and two widths, for review by eye.
import { mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { type Browser, chromium, type Page } from '@playwright/test';
import { preview } from 'vite';

const OUTPUT = fileURLToPath(new URL('../artifacts/showcase', import.meta.url));
const ROOT = fileURLToPath(new URL('../showcase', import.meta.url));
const VIEWPORTS = { '1440': { width: 1440, height: 900 }, '390': { width: 390, height: 844 } };
const THEMES = ['dark', 'light'] as const;
const SCREENS = ['stage', 'console', 'document', 'room/call', 'room/audio', 'room/talk'];
const SECTIONED = ['tokens', 'components'];

interface IRun {
  readonly theme: (typeof THEMES)[number];
  readonly problems: string[];
}

interface IShot {
  readonly path: string;
  readonly name: string;
  readonly width: keyof typeof VIEWPORTS;
}

async function open(browser: Browser, shot: IShot, problems: string[]): Promise<Page> {
  const page = await browser.newPage({ viewport: VIEWPORTS[shot.width], reducedMotion: 'reduce' });
  page.on('pageerror', (error) => problems.push(`${shot.name}: ${error.message}`));
  page.on('console', (message) => problems.push(`${shot.name}: ${message.text()}`));
  await page.goto(shot.path);
  await page.evaluate('document.fonts.ready');
  const overflow = Number(await page.evaluate('document.documentElement.scrollWidth - window.innerWidth'));
  if (overflow > 0) {
    problems.push(`${shot.name}: ${overflow}px of horizontal overflow`);
  }
  return page;
}

async function photograph(browser: Browser, shot: IShot, problems: string[]): Promise<void> {
  const page = await open(browser, shot, problems);
  // A room is one screen with a docked toolbar: a full page picture would draw the dock mid-content.
  await page.screenshot({ path: `${OUTPUT}/${shot.name}.png`, fullPage: !shot.name.startsWith('room') });
  await page.close();
}

async function photographSections(browser: Browser, shot: IShot, problems: string[]): Promise<void> {
  const page = await open(browser, shot, problems);
  await page.screenshot({ path: `${OUTPUT}/${shot.name}-top.png` });
  // The sticky bar would otherwise be painted over the middle of a tall section.
  await page.getByRole('banner').evaluate((bar) => Object.assign(bar.style, { position: 'static' }));
  const sections = await page.locator('section.section').all();
  for (const [index, section] of sections.entries()) {
    await section.screenshot({ path: `${OUTPUT}/${shot.name}-${index + 1}.png` });
  }
  await page.close();
}

function plan(base: string): { screens: IShot[]; sections: IShot[] } {
  const screens: IShot[] = [];
  const sections: IShot[] = [];
  for (const theme of THEMES) {
    for (const width of ['1440', '390'] as const) {
      const shot = (view: string, extra = '', label = '') => {
        const path = `${base}?theme=${theme}${extra}#${view}`;
        return { path, width, name: `${view.replace('/', '-')}${label}-${theme}-${width}` };
      };
      screens.push(...SCREENS.map((view) => shot(view)));
      screens.push(shot('stage', '&scene=bright', '-bright'));
      screens.push(shot('room/talk', '&loading=true', '-loading'));
      sections.push(...SECTIONED.map((view) => shot(view)));
      screens.push(...SCREENS.map((view) => shot(view, '&accent=ff8c42', '-orange')));
      screens.push(...SCREENS.map((view) => shot(view, '&accent=a78bfa', '-violet')));
    }
  }
  return { screens, sections };
}

// States that only exist after an interaction: the sheet, the dialog, the toasts and keyboard focus.
async function photographStates(browser: Browser, base: string, problems: string[]): Promise<void> {
  for (const theme of THEMES) {
    const sheet = { path: `${base}?theme=${theme}#console`, name: `state-sheet-${theme}-390`, width: '390' } as const;
    const phone = await open(browser, sheet, problems);
    await phone.locator('.lab-shell__main .lab-list__row').first().click();
    await phone.screenshot({ path: `${OUTPUT}/${sheet.name}.png` });
    await phone.close();
    await photographChat(browser, base, { theme, problems });
    await photographOverlays(browser, base, { theme, problems });
  }
}

async function photographChat(browser: Browser, base: string, run: IRun): Promise<void> {
  const name = `state-chat-${run.theme}-390`;
  const path = `${base}?theme=${run.theme}#room/call`;
  const page = await open(browser, { path, name, width: '390' }, run.problems);
  await page.getByRole('toolbar').getByRole('button', { name: 'Conversation' }).click();
  await page.screenshot({ path: `${OUTPUT}/${name}.png` });
  await page.close();
}

async function photographOverlays(browser: Browser, base: string, run: IRun): Promise<void> {
  const name = `state-toasts-${run.theme}-1440`;
  const path = `${base}?theme=${run.theme}#components`;
  const page = await open(browser, { path, name, width: '1440' }, run.problems);
  for (const label of ['Info', 'Success', 'Warning', 'Failure']) {
    await page.getByRole('button', { name: label, exact: true }).click();
  }
  await page.keyboard.press('Tab');
  await page.screenshot({ path: `${OUTPUT}/${name}.png` });
  await page.getByRole('button', { name: 'Open dialog' }).click();
  await page.screenshot({ path: `${OUTPUT}/state-dialog-${run.theme}-1440.png` });
  await page.close();
}

async function main(): Promise<void> {
  rmSync(OUTPUT, { recursive: true, force: true });
  mkdirSync(OUTPUT, { recursive: true });
  const server = await preview({ root: ROOT, preview: { port: 4311 } });
  const browser = await chromium.launch();
  const problems: string[] = [];
  const { screens, sections } = plan('http://localhost:4311/');
  for (const shot of screens) {
    await photograph(browser, shot, problems);
  }
  for (const shot of sections) {
    await photographSections(browser, shot, problems);
  }
  await photographStates(browser, 'http://localhost:4311/', problems);
  await browser.close();
  await server.close();
  process.stdout.write(problems.length === 0 ? 'no problems\n' : `${problems.join('\n')}\n`);
  process.exitCode = problems.length === 0 ? 0 : 1;
}

await main();
