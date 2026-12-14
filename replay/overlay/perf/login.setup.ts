// Logs in once per side (pairrun's auth.setup) as the account perf/seed.mjs made.
//
// memos keeps a 15-minute access token in localStorage and rotates its refresh
// cookie on every refresh, so a saved login stops working once the first run has
// refreshed it (the data isn't reset between runs). So, after the normal sign-in
// form, this swaps the stored token for a personal access token that doesn't
// expire: every run then starts signed in the same way, with no refresh request.
import { expect, test as setup } from '@playwright/test';

const USERNAME = 'demo';
const PASSWORD = 'pairrun-replay-only';

setup('log in', async ({ page }) => {
  await page.goto('/auth');
  await page.locator('#signin-username').fill(USERNAME);
  await page.locator('#signin-password').fill(PASSWORD);
  await page.locator('form button[type="submit"]').click();
  await expect(page).not.toHaveURL(/\/auth/);
  await expect(page.getByText('N-0400').first()).toBeVisible();

  const request = page.context().request;
  const signIn = await request.post('/api/auth/signin', {
    data: { passwordCredentials: { username: USERNAME, password: PASSWORD } },
  });
  expect(signIn.status()).toBe(200);
  const body = await signIn.json();
  const accessToken: string = body.accessToken ?? body.access_token;
  const userName: string = body.user?.name ?? `users/${USERNAME}`;
  const created = await request.post(`/api/${userName}/personalAccessTokens`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    data: { parent: userName, description: 'pairrun' },
  });
  expect(created.status()).toBe(200);
  const { token } = await created.json();
  expect(token).toMatch(/^memos_pat_/);

  await page.evaluate((pat) => {
    localStorage.setItem('memos_access_token', pat);
    localStorage.setItem('memos_token_expires_at', '2099-01-01T00:00:00.000Z');
  }, token);
  await page.reload();
  await expect(page.getByText('N-0400').first()).toBeVisible();
});
