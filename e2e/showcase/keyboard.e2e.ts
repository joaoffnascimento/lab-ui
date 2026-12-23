import { expect, type Page, test } from '@playwright/test';

// A radio group is one tab stop; its other options are reached with the arrows.
const MARK_TARGETS = `(() => {
  const selector = 'a[href], button:not(:disabled), input:not(:disabled), select, textarea:not(:disabled), pre[tabindex], summary';
  const visible = [...document.querySelectorAll(selector)].filter((node) => {
    return node.checkVisibility({ visibilityProperty: true }) && (node.type !== 'radio' || node.checked);
  });
  visible.forEach((node) => node.setAttribute('data-target', 'true'));
  return visible.length;
})()`;

// The ring of the focused element against every ancestor that would cut what leaves its box.
const CLIPPED_BY = `(() => {
  const node = document.activeElement;
  const style = getComputedStyle(node);
  if (style.outlineStyle === 'none') {
    return '';
  }
  const reach = Math.max(0, parseFloat(style.outlineOffset) + parseFloat(style.outlineWidth));
  const box = node.getBoundingClientRect();
  for (let parent = node.parentElement; parent && parent !== document.body; parent = parent.parentElement) {
    const { overflowX, overflowY } = getComputedStyle(parent);
    const frame = parent.getBoundingClientRect();
    const isCutX = overflowX !== 'visible' && (box.left - reach < frame.left - 0.5 || box.right + reach > frame.right + 0.5);
    const isCutY = overflowY !== 'visible' && (box.top - reach < frame.top - 0.5 || box.bottom + reach > frame.bottom + 0.5);
    if (isCutX || isCutY) {
      return node.textContent.trim().slice(0, 30) + ' cut by ' + parent.className;
    }
  }
  return '';
})()`;

const clipped: string[] = [];

async function tabThrough(page: Page, count: number): Promise<number> {
  for (let step = 0; step < count; step += 1) {
    await page.keyboard.press('Tab');
    await page.evaluate("document.activeElement.setAttribute('data-reached', 'true')");
    const cut = String(await page.evaluate(CLIPPED_BY));
    if (cut) {
      clipped.push(cut);
    }
  }
  return Number(await page.evaluate("document.querySelectorAll('[data-target]:not([data-reached])').length"));
}

for (const screen of ['tokens', 'components', 'stage', 'console', 'document', 'room/call', 'room/audio', 'room/talk']) {
  for (const width of [360, 1440]) {
    test(`should reach every control of ${screen} and show its whole ring at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(`/#${screen}`);
      const count = Number(await page.evaluate(MARK_TARGETS));
      clipped.length = 0;

      const unreached = await tabThrough(page, count + 2);

      expect(unreached).toBe(0);
      expect(clipped).toEqual([]);
    });
  }
}

test('should open and close the dialog with the keyboard and give the focus back', async ({ page }) => {
  await page.goto('/#components');
  const opener = page.getByRole('button', { name: 'Open dialog' });
  await opener.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();

  await page.keyboard.press('Escape');

  await expect(opener).toBeFocused();
});

test('should move through a segmented control with the arrows', async ({ page }) => {
  await page.goto('/#components');
  await page.getByRole('radio', { name: 'Grid' }).focus();

  await page.keyboard.press('ArrowRight');

  await expect(page.getByRole('radio', { name: 'Speaker' })).toBeChecked();
});

test('should keep the focus in the sheet and give it back to the row', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#console');
  const row = page.getByRole('button', { name: /interview-raw/ });
  await row.press('Enter');
  await expect(page.getByRole('button', { name: 'Close details' })).toBeFocused();

  for (let step = 0; step < 5; step += 1) {
    await page.keyboard.press('Tab');
  }
  const isInside = await page.evaluate(
    "document.activeElement === document.body || !!document.activeElement.closest('.lab-shell__detail')",
  );
  await page.getByRole('button', { name: 'Close details' }).press('Escape');

  expect(isInside).toBe(true);
  await expect(row).toBeFocused();
});

// The same check for what sits deeper in a scrolling column, flush against its edges.
for (const width of [360, 1440]) {
  test(`should show the whole ring of a nested control in a scrolling column at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 });
    await page.goto('/#room/talk');
    await page.evaluate(`(() => {
      for (const column of document.querySelectorAll('.lab-shell__main, .lab-shell__detail')) {
        const nest = document.createElement('div');
        nest.innerHTML = '<div><button type="button" class="lab-button lab-button--primary">Deep</button></div>';
        column.prepend(nest);
      }
    })()`);
    if (width < 1100) {
      await page.getByRole('button', { name: 'People' }).click();
    }
    const column = width < 1100 ? '.lab-shell__detail' : '.lab-shell__main';
    const nested = page.locator(column).getByRole('button', { name: 'Deep' });
    await nested.focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');

    await expect(nested).toBeFocused();
    await expect(nested).not.toHaveCSS('outline-style', 'none');
    expect(await page.evaluate(CLIPPED_BY)).toBe('');
  });
}
