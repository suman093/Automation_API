import { test, expect } from '@playwright/test';
import { ApiClient } from '../utils/apiClient';
import { testData } from '../utils/testData';

test('Delete item from cart and verify deletion', async ({ request }) => {
  const api = new ApiClient(request);

  const username = `playwright_${Date.now()}`;
  const password = 'Test1234!';

  const signupResponse = await api.signup(username, password);
  expect(signupResponse.status()).toBe(200);

  const loginResponse = await api.login(username, password);
  expect(loginResponse.status()).toBe(200);

  const authToken = await api.extractAuthToken(loginResponse);
  expect(authToken.length).toBeGreaterThan(0);

  const addToCartResponse = await api.addToCart(authToken, testData.productId);
  expect(addToCartResponse.status()).toBe(200);

  const cartResponse = await api.viewCart(authToken);
  expect(cartResponse.status()).toBe(200);

  const cartBody = await cartResponse.json();
  const cartItems = Array.isArray(cartBody.Items) ? cartBody.Items : [];

  expect(cartItems.length, `Expected cart to contain at least one item. Received: ${JSON.stringify(cartBody)}`).toBeGreaterThan(0);

  const itemId = cartItems[0].id;
  const deleteResponse = await api.deleteItem(itemId, authToken);
  expect(deleteResponse.status()).toBe(200);

  const updatedCart = await api.viewCart(authToken);
  const updatedBody = await updatedCart.json();
  const updatedItems = Array.isArray(updatedBody.Items) ? updatedBody.Items : [];

  const deletedItem = updatedItems.find((item) => item.id === itemId);
  expect(deletedItem).toBeUndefined();
});