
import { test, expect } from '@playwright/test';

test('GET /products returns 200 and a valid product list', async ({ request }) => {
  const response = await request.get('https://api.practicesoftwaretesting.com/products', {
    headers: { Accept: 'application/json' },
  });

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(Array.isArray(body.data)).toBe(true);
  expect(body.data.length).toBeGreaterThan(0);
  expect(body.data[0]).toHaveProperty('name');
});
