// One memo's own page (task list, code block, quote, list), then another.
import { expect, test, type Page } from '@playwright/test';

// Each step ends once the page's lazy-loaded code has arrived, so a chunk that
// lands a moment late is counted in the same step on both sides. (Not
// 'networkidle': memos keeps a live-update stream, /api/sse, open.)
async function settle(page: Page) {
  // Code blocks are highlighted by code loaded on demand (3 chunks in newer
  // versions): when one of the seed's code blocks is on screen, wait for its
  // highlighting first, so those chunks always land inside this step.
  const code = page.getByText(/const total\d+/).first();
  if (await code.isVisible().catch(() => false)) {
    await page
      .locator('.memos-code-token, [class*="hljs-"]')
      .first()
      .waitFor({ state: 'attached', timeout: 5000 })
      .catch(() => undefined);
  }
  await page.waitForFunction(
    () => {
      const w = window as unknown as { __lastAsset?: number; __seen?: number };
      performance.setResourceTimingBufferSize(2000);
      const assets = performance.getEntriesByType('resource').filter((e) => e.name.includes('/assets/'));
      const now = performance.now();
      if (assets.length !== w.__seen) {
        w.__seen = assets.length;
        w.__lastAsset = now;
      }
      return now - (w.__lastAsset ?? 0) > 500;
    },
    undefined,
    { polling: 100 },
  );
}

test('memo', async ({ page }) => {
  await test.step('open a memo', async () => {
    await page.goto('/memos/seed-0385');
    await expect(page.getByText('N-0385').first()).toBeVisible();
    await expect(page.getByText('A longer thought').first()).toBeVisible();
    await settle(page);
  });
  await test.step('open another memo', async () => {
    await page.goto('/memos/seed-0300');
    await expect(page.getByText('N-0300').first()).toBeVisible();
    await settle(page);
  });
});
