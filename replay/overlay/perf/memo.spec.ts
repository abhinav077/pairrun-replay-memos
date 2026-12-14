// One memo's own page (task list, code block, quote, list), then another.
import { expect, test } from '@playwright/test';

test('memo', async ({ page }) => {
  await test.step('open a memo', async () => {
    await page.goto('/memos/seed-0385');
    await expect(page.getByText('N-0385').first()).toBeVisible();
    await expect(page.getByText('A longer thought').first()).toBeVisible();
  });
  await test.step('open another memo', async () => {
    await page.goto('/memos/seed-0300');
    await expect(page.getByText('N-0300').first()).toBeVisible();
  });
});
