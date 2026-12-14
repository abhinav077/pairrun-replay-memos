// The signed-in timeline: the newest memos, then two more pages by scrolling
// (memos loads 16 at a time as the page nears its end).
import { expect, test } from '@playwright/test';

const toBottom = () => window.scrollTo(0, document.documentElement.scrollHeight);

test('home', async ({ page }) => {
  await test.step('open home', async () => {
    await page.goto('/');
    await expect(page.getByText('N-0400').first()).toBeVisible();
  });
  await test.step('scroll to page 2', async () => {
    await page.evaluate(toBottom);
    await expect(page.getByText('N-0375').first()).toBeVisible();
  });
  await test.step('scroll to page 3', async () => {
    await page.evaluate(toBottom);
    await expect(page.getByText('N-0360').first()).toBeVisible();
  });
});
