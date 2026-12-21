import { expect, test } from '@playwright/test';

test('displays 404 page for an unknown route', async ({ page }) => {
  await page.goto('/unknown-page');

  await expect(page.getByRole('heading', { name: /404/i })).toBeVisible();

  await expect(page.getByText(/the page you are looking for/i)).toBeVisible();

  const backLink = page.getByRole('link', {
    name: /back to character catalog/i,
  });

  await expect(backLink).toBeVisible();

  await backLink.click();

  await expect(page.getByRole('heading', { name: 'Character Catalog' })).toBeVisible();

  await expect(page).toHaveURL(/\/\?page=1$/);
});
