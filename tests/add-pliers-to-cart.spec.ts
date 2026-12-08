
import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

test('adding a product to the cart displays it in the cart', async ({ page }) => {
  const productName = 'Pliers';
  const expectedQuantity = '1';

  const searchPage = new SearchPage(page);

  await searchPage.goto();
  await searchPage.searchFor(productName);

  const productResult = page.getByRole('heading', {
    name: productName,
    exact: true,
  });

  await expect(productResult).toBeVisible();
  await productResult.click();

  await expect(
    page.getByRole('heading', {
      name: productName,
      exact: true,
      level: 1,
    }),
  ).toBeVisible();

  await page.getByRole('button', { name: 'Add to cart' }).click();

  await expect(page.getByRole('alert'))
    .toHaveText('Product added to shopping cart.');

  await page.getByRole('link', { name: 'cart' }).click();

  const productCartRow = page.getByRole('row').filter({
    has: page.getByRole('spinbutton', {
      name: `Quantity for ${productName}`,
    }),
  }).filter({
    hasText: productName,
  });

  await expect(productCartRow).toBeVisible();

  await expect(
    productCartRow.getByRole('spinbutton', {
      name: `Quantity for ${productName}`,
    }),
  ).toHaveValue(expectedQuantity);
});
