import { test, expect } from '@playwright/test';
import products from '../src/data/products.json' with { type: 'json' };

test('adds a product to the cart', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Add to cart' }).first().click();

  await page.getByRole('button', { name: 'Cart', exact: true }).click();

  const cart = page.getByRole('region', { name: 'Cart', exact: true });

  await expect(cart.getByText(products[0].title)).toBeVisible();

  await expect(page.getByText('Total quantity: 1', { exact: true })).toBeVisible();
});

test('changes product quantity', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Add to cart' }).first().click();

  await page.getByRole('button', { name: 'Cart', exact: true }).click();

  const cart = page.getByRole('region', { name: 'Cart', exact: true });

  await cart
    .getByRole('button', {
      name: `Increase ${products[0].title} quantity`,
    })
    .click();

  await expect(page.getByText('Total quantity: 2', { exact: true })).toBeVisible();

  await cart
    .getByRole('button', {
      name: `Decrease ${products[0].title} quantity`,
    })
    .click();

  await expect(page.getByText('Total quantity: 1', { exact: true })).toBeVisible();
});

test('preserves cart across navigation', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Add to cart' }).first().click();

  await page.getByRole('button', { name: 'Cart', exact: true }).click();

  const cart = page.getByRole('region', { name: 'Cart', exact: true });

  await expect(cart.getByText(products[0].title)).toBeVisible();

  await page.getByRole('button', { name: 'Products', exact: true }).click();

  await expect(cart).not.toBeVisible();

  await page.getByRole('button', { name: 'Cart', exact: true }).click();

  await expect(cart.getByText(products[0].title)).toBeVisible();

  await expect(page.getByText('Total quantity: 1', { exact: true })).toBeVisible();
});
