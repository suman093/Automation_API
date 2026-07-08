import { test, expect } from '@playwright/test';

const credentials = [
  {
    username: 'golduser',
    password: 'admin',
  },
  {
    username: 'admin',
    password: 'admin',
  },
];

for (const data of credentials) {
  test(`Login with username: ${data.username}`, async ({ page }) => {
    try {
      await page.goto('https://www.demoblaze.com/', { waitUntil: 'domcontentloaded', timeout: 60000 });

      // Wait a bit for page to fully load
      await page.waitForTimeout(2000);

      // Click login link
      await page.getByRole('link', { name: 'Log in' }).click();

      // Wait for login modal to be visible
      await page.locator('#logInModal').waitFor({ state: 'visible', timeout: 10000 });

      // Fill in credentials
      await page.locator('#loginusername').fill(data.username);
      await page.locator('#loginpassword').fill(data.password);

      // Click login button and wait for network to settle
      await page.getByRole('button', { name: 'Log in' }).click();
      await page.waitForLoadState('networkidle', { timeout: 15000 });

      // Wait for modal to close
      await page.locator('#logInModal').waitFor({ state: 'hidden', timeout: 10000 });

      // Now check if username appears
      await expect(page.locator('#nameofuser')).toContainText(data.username, { timeout: 10000 });

      console.log(`✅ ${data.username} logged in successfully`);

      // Logout
      await page.getByRole('link', { name: 'Log out' }).click();
      await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();

    } catch (error) {
      console.error(`❌ Test failed for ${data.username}:`, error.message);
      throw error;
    }
  });
}