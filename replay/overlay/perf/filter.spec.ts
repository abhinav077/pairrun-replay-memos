// The timeline filtered by a tag, then by a word (both are ?filter= links, as
// clicking a tag or searching makes them).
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

test('filter', async ({ page }) => {
  await test.step('filter by tag', async () => {
    await page.goto('/?filter=tagSearch:travel');
    await expect(page.getByText('N-0394').first()).toBeVisible();
    await settle(page);
  });
  await test.step('search a word', async () => {
    await page.goto('/?filter=contentSearch:seedlings');
    await expect(page.getByText('N-0396').first()).toBeVisible();
    await settle(page);
  });
});
