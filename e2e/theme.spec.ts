import { test, expect } from '@playwright/test';

test('switches between light and dark themes', async ({ page }) => {
  await page.goto('/');

  const html = page.locator('html');

  await expect(html).toHaveAttribute('data-theme', 'light');

  await page.getByRole('button', { name: 'Dark mode' }).click();

  await expect(html).toHaveAttribute('data-theme', 'dark');

  await page.getByRole('button', { name: 'Light mode' }).click();

  await expect(html).toHaveAttribute('data-theme', 'light');
});
