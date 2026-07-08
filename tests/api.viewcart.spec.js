import { test, expect } from '@playwright/test';
import { ApiClient } from '../utils/apiClient';

test('View Cart', async ({ request }) => {
  const api = new ApiClient(request);
  const username = `playwright_${Date.now()}`;
  const password = 'Test1234!';

  const signupResponse = await api.signup(username, password);
  expect(signupResponse.status()).toBe(200);

  const loginResponse = await api.login(username, password);
  expect(loginResponse.status()).toBe(200);

  const authToken = await api.extractAuthToken(loginResponse);
  const response = await api.viewCart(authToken);
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body).toBeDefined();
});