import { test, expect } from '@playwright/test';
import { ApiClient } from '../utils/apiClient';
import { testData } from '../utils/testData';

test('Add product to cart', async ({ request }) => {
  const api = new ApiClient(request);
  const username = `playwright_${Date.now()}`;
  const password = 'Test1234!';

  const signupResponse = await api.signup(username, password);
  expect(signupResponse.status()).toBe(200);

  const loginResponse = await api.login(username, password);
  expect(loginResponse.status()).toBe(200);

  const authToken = await api.extractAuthToken(loginResponse);
  const response = await api.addToCart(authToken, testData.productId);
  expect(response.status()).toBe(200);
});