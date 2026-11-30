import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

let addedToCart = false;

test.afterEach(async ({ page }) => {
  if (!addedToCart) {
    return;
  }

  addedToCart = false;
  await page.goto('/checkout');

  const pliersCartRow = page.getByRole('row', {
    name: /Pliers.*\$12\.01.*\$12\.01/,
  });

  if (await pliersCartRow.count() > 0) {
    await pliersCartRow.locator('a.btn-danger').click();
    await expect(pliersCartRow).toHaveCount(0);
  }
});

test('adding a Pliers product to the cart displays it in the cart', async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.goto();
  await searchPage.searchFor('Pliers');

  const pliersResult = page.getByRole('heading', {
    name: 'Pliers',
    exact: true,
    level: 5,
  });
  await expect(pliersResult).toBeVisible();
  await pliersResult.click();

  await expect(page.getByRole('heading', { name: 'Pliers', exact: true, level: 1 }))
    .toBeVisible();
  await expect(page.getByText('$12.01', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Add to cart' }).click();
  addedToCart = true;
  await expect(page.getByRole('alert'))
    .toHaveText('Product added to shopping cart.');

  await page.getByRole('link', { name: 'cart' }).click();

  const pliersCartRow = page.getByRole('row', {
    name: /Pliers.*\$12\.01.*\$12\.01/,
  });
  await expect(pliersCartRow).toBeVisible();
  await expect(
    page.getByRole('spinbutton', { name: 'Quantity for Pliers' }),
  ).toHaveValue('1');
});
