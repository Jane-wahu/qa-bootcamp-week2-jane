
import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

test('a search for pliers shows only products with pliers in the name', async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.goto();
  await searchPage.searchFor('pliers');

  await expect.poll(async () => {
    const names = await searchPage.productNames.allTextContents();

    return names.length > 0 &&
      names.every(name => /pliers/i.test(name));
  }).toBe(true);
});
