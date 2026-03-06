import { test, expect } from '@playwright/test';

test('homepage loads successfully', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/.+/);
  console.log('BASE_URL:', process.env.BASE_URL || '(not set, using config default)');
  console.log('Page title:', await page.title());
});

test('page has visible content', async ({ page }) => {
  await page.goto('/');
  const body = page.locator('body');
  await expect(body).toBeVisible();
});
