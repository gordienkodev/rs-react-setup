import { test, expect } from '@playwright/test';

test('adds a product to the cart', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Add to cart' }).first().click();

  const cart = page.getByRole('region', { name: 'Cart', exact: true });

  await expect(cart.getByText('Laptop', { exact: true })).toBeVisible();

  await expect(page.getByText('Total quantity: 1', { exact: true })).toBeVisible();
});
