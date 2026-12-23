import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

const SCREENS = ['tokens', 'components', 'stage', 'console', 'document', 'room/call', 'room/audio', 'room/talk'];
const THEMES = ['dark', 'light'];
const WIDTHS = [360, 1440];
const ACCENTS = ['ffd166', 'ff8c42', '4f8cff', '5eead4', 'ff5d73', 'a78bfa', 'f472b6'];

async function violations(page: Page) {
  // Entry animations are still fading in otherwise, and the audit would judge a half transparent colour.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const result = await new AxeBuilder({ page }).analyze();
  return result.violations.map((found) => `${found.id}: ${found.nodes.map((node) => node.target).join(', ')}`);
}

// Contrast of two CSS colours as the browser paints them, whatever syntax they were computed to.
const CONTRAST = `(() => {
  const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const luminance = (color) => {
    context.fillStyle = color;
    context.fillRect(0, 0, 1, 1);
    const [r, g, b] = [...context.getImageData(0, 0, 1, 1).data].map((value) => {
      const channel = value / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const ratio = (first, second) => {
    const [high, low] = [luminance(first), luminance(second)].sort((a, b) => b - a);
    return (high + 0.05) / (low + 0.05);
  };
  const probe = document.body.appendChild(document.createElement('span'));
  const read = (token) => {
    probe.style.color = 'var(' + token + ')';
    return getComputedStyle(probe).color;
  };
  const result = {
    text: ratio(read('--lab-accent-text'), read('--lab-bg')),
    ink: ratio(read('--lab-accent-ink'), read('--lab-accent')),
  };
  probe.remove();
  return result;
})()`;

for (const theme of THEMES) {
  for (const width of WIDTHS) {
    for (const screen of SCREENS) {
      test(`should have no violation on ${screen} in ${theme} at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(`/?theme=${theme}#${screen}`);

        expect(await violations(page)).toEqual([]);
        expect(await page.evaluate('document.documentElement.scrollWidth - window.innerWidth')).toBe(0);
      });
    }
  }

  test(`should derive readable accent colours in ${theme} for every project accent`, async ({ page }) => {
    for (const accent of ACCENTS) {
      await page.goto(`/?theme=${theme}&accent=${accent}#tokens`);
      await page.reload();
      const ratios = (await page.evaluate(CONTRAST)) as { text: number; ink: number };

      expect.soft(ratios.text, `text ${accent}`).toBeGreaterThanOrEqual(4.5);
      expect.soft(ratios.ink, `ink ${accent}`).toBeGreaterThanOrEqual(4.5);
    }
  });

  test(`should have no violation with the dialog and toasts open in ${theme}`, async ({ page }) => {
    await page.goto(`/?theme=${theme}#components`);
    for (const name of ['Info', 'Success', 'Warning', 'Failure']) {
      await page.getByRole('button', { name, exact: true }).click();
    }
    expect(await violations(page)).toEqual([]);

    await page.getByRole('button', { name: 'Open dialog' }).click();

    expect(await violations(page)).toEqual([]);
  });

  test(`should have no violation with the sheet open in ${theme}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/?theme=${theme}#console`);

    await page.getByRole('button', { name: /interview-raw/ }).click();

    expect(await violations(page)).toEqual([]);
  });
}

test('should be dark on a light system until the reader chooses, and remember it', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/#stage');
  const background = () => page.evaluate('getComputedStyle(document.documentElement).backgroundColor');
  const initial = await background();

  await page.getByRole('button', { name: 'Use the light theme' }).click();
  await page.reload();

  expect([initial, await background()]).toEqual(['rgb(7, 9, 10)', 'rgb(246, 247, 249)']);
});

test('should pause a toast while the pointer is on it', async ({ page }) => {
  await page.clock.install();
  await page.goto('/#components');
  await page.getByRole('button', { name: 'Info', exact: true }).click();
  const message = page.getByText('Link copied');

  await message.hover();
  await page.clock.runFor(20_000);
  await expect(message).toBeVisible();
  await page.mouse.move(0, 0);
  await page.clock.runFor(20_000);

  await expect(message).toBeHidden();
});

// The label of a chip against its own opaque background, after the pointer, the keyboard or a press.
const CHIP_CONTRASTS = `(() => {
  const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const luminance = (color) => {
    context.fillStyle = color;
    context.fillRect(0, 0, 1, 1);
    const [r, g, b] = [...context.getImageData(0, 0, 1, 1).data].map((value) => {
      const channel = value / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  return [...document.querySelectorAll('button .lab-chip')].map((chip) => {
    const style = getComputedStyle(chip);
    const [high, low] = [luminance(style.color), luminance(style.backgroundColor)].sort((a, b) => b - a);
    return (high + 0.05) / (low + 0.05);
  });
})()`;

for (const theme of THEMES) {
  test(`should keep labels inside buttons readable in every state in ${theme}`, async ({ page }) => {
    for (const accent of ACCENTS) {
      await page.goto(`/?theme=${theme}&accent=${accent}#components`);
      await page.reload();
      const first = page.locator('button:has(.lab-chip)').first();
      await first.hover();
      await page.mouse.down();
      const ratios = (await page.evaluate(CHIP_CONTRASTS)) as number[];
      await page.mouse.up();

      expect(ratios.length).toBeGreaterThan(0);
      expect(Math.min(...ratios), accent).toBeGreaterThanOrEqual(4.5);
    }
  });
}

test('should lay out one to twelve tiles without moving what is below the grid', async ({ page }) => {
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/#room/call');
    const below = page.getByRole('toolbar');
    const before = (await below.boundingBox())?.y;
    for (let count = 1; count <= 12; count += 1) {
      const found = await page.evaluate(`(() => {
        const grid = document.querySelector('.lab-tile-grid');
        const tile = grid.querySelector('.lab-tile');
        grid.replaceChildren(...Array.from({ length: ${count} }, () => tile.cloneNode(true)));
        const frame = grid.getBoundingClientRect();
        return [...grid.children].every((child) => {
          const box = child.getBoundingClientRect();
          return box.width >= 80 && box.height >= 80 && box.bottom <= frame.bottom + 1 && box.right <= frame.right + 1;
        });
      })()`);

      expect(found, `${count} tiles at ${width}px`).toBe(true);
      expect((await below.boundingBox())?.y).toBe(before);
    }
  }
});

test('should keep a hidden sheet control hidden on a narrow screen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#components');

  await expect(page.getByText('Hidden sheet control')).toBeHidden();
});

test('should give no room to an empty live region and keep it in the page', async ({ page }) => {
  await page.goto('/#components');
  const regions = page.locator('form .lab-live');

  const heights = await regions.evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().height));

  await expect(regions).toHaveCount(2);
  expect(heights[0]).toBeGreaterThan(40);
  expect(heights[1]).toBeLessThanOrEqual(1);
});

test('should show on and off without reading aria-pressed', async ({ page }) => {
  await page.goto('/#components');
  const colour = (name: string) => page.getByRole('button', { name }).evaluate((node) => getComputedStyle(node).color);

  const off = await colour('camera data-off');

  expect(off).toBe(await colour('mic data-off'));
  expect(off).not.toBe(await colour('camera data-on'));
});

for (const width of WIDTHS) {
  test(`should scroll the conversation and not the page in a filling console at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 });
    await page.goto('/#room/talk');
    const log = page.getByRole('log');
    await log.evaluate((node) =>
      node.append(...Array.from({ length: 40 }, () => node.lastElementChild?.cloneNode(true) as Node)),
    );

    const sizes = await log.evaluate((node) => [
      node.scrollHeight > node.clientHeight,
      document.documentElement.scrollHeight,
    ]);

    expect(sizes).toEqual([true, 700]);
    await expect(page.getByRole('textbox', { name: 'Message' })).toBeInViewport();
  });
}

test('should keep the skeleton of a conversation in the column of the messages', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/?loading=true#room/talk');
  const log = page.getByRole('log');

  const widths = await log.evaluate((node) => [node.firstElementChild?.clientWidth, node.clientWidth]);

  expect(widths[0]).toBe(44 * 16);
  expect(widths[1]).toBeGreaterThan(44 * 16);
});

test('should put the panel before the conversation on a wide screen', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/#room/talk');

  const panel = await page.getByRole('region', { name: 'People' }).boundingBox();
  const log = await page.getByRole('log').boundingBox();

  expect(panel?.x).toBeLessThan(log?.x ?? 0);
});

test('should keep the name of the home link when it is out of sight', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/#stage');

  await expect(page.getByRole('link', { name: 'lab-ui' })).toBeVisible();
});

test('should let a card stack its children', async ({ page }) => {
  await page.goto('/#components');

  await expect(page.locator('.lab-card.lab-stack')).toHaveCSS('display', 'flex');
});

for (const width of WIDTHS) {
  test(`should keep the floating picture off the controls of the stage at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/#stage');
    const picture = await page.getByRole('figure', { name: 'Your camera' }).boundingBox();
    const choice = await page.getByRole('button', { name: /Open the door/ }).boundingBox();
    const heading = await page.getByRole('heading', { name: /Someone knocks/ }).boundingBox();

    expect((picture?.y ?? 0) + (picture?.height ?? 0)).toBeLessThanOrEqual(heading?.y ?? 0);
    expect(picture?.y).toBeLessThan(choice?.y ?? 0);
  });
}

test('should keep the overlay of a scene dark in the light theme', async ({ page }) => {
  await page.goto('/?theme=light#stage');
  const heading = page.getByRole('heading', { name: /Someone knocks/ });

  await expect(heading).toHaveCSS('color', 'rgb(242, 247, 244)');
});
