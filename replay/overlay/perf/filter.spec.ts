// The timeline filtered by a tag, then by a word (both are ?filter= links, as
// clicking a tag or searching makes them).
import { expect, test } from '@playwright/test';

test('filter', async ({ page }) => {
  await test.step('filter by tag', async () => {
    await page.goto('/?filter=tagSearch:travel');
    await expect(page.getByText('N-0394').first()).toBeVisible();
  });
  await test.step('search a word', async () => {
    await page.goto('/?filter=contentSearch:seedlings');
    await expect(page.getByText('N-0396').first()).toBeVisible();
  });
});
