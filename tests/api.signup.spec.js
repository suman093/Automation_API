// @ts-check
import { test, expect } from '@playwright/test';

test('POST /signup accepts a new user registration', async ({ request }) => {
  const username = `playwright_${Date.now()}`;
  const response = await request.post('https://api.demoblaze.com/signup', {
    data: {
      username,
      password: 'Test1234!',
    },
  });

  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();

  const body = await response.json();
  expect(body).toBe('');
});
