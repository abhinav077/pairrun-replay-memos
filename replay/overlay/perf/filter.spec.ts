// The timeline filtered by a tag, then by a word (both are ?filter= links, as
// clicking a tag or searching makes them).
import { expect, test, type Page } from '@playwright/test';

// Newer memos (offline mode) installs a service worker that downloads every
// asset of the app on the first visit, racing the page's own requests, so the
// counts differed between two copies of the same commit. Each run is a first
// visit, so this hides the worker: memos then works as in a browser without one.
async function noServiceWorker(page: Page) {
  await page.addInitScript(() => {
    delete (Navigator.prototype as unknown as { serviceWorker?: unknown }).serviceWorker;
  });
}

// Each step ends once the page's lazy-loaded code has arrived, so a chunk that
// lands a moment late is counted in the same step on both sides. (Not
// 'networkidle': memos keeps a live-update stream, /api/sse, open.)
async function settle(page: Page) {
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
  await noServiceWorker(page);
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
