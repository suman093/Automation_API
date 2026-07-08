import { test, expect } from '@playwright/test';
import { ApiClient } from '../utils/apiClient';

test('Login API', async ({ request }) => {
  const api = new ApiClient(request);
  const username = `playwright_${Date.now()}`;
  const password = 'Test1234!';

  const signupResponse = await api.signup(username, password);
  expect(signupResponse.status()).toBe(200);

  const response = await api.login(username, password);
  expect(response.status()).toBe(200);

  const authToken = await api.extractAuthToken(response);
  expect(authToken.length).toBeGreaterThan(0);
});