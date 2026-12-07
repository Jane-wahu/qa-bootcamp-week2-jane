import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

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

  await page.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByRole('alert'))
    .toHaveText('Product added to shopping cart.');

  await page.getByRole('link', { name: 'cart' }).click();

  const pliersCartRow = page.getByRole('row', {
    name: /^Pliers Quantity for Pliers\b/,
  });
  await expect(pliersCartRow).toBeVisible();
  await expect(
    pliersCartRow.getByRole('spinbutton', { name: 'Quantity for Pliers' }),
  ).toHaveValue('1');
});
