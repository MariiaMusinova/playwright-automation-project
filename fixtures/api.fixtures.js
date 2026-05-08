// fixtures/api.fixtures.js
import { test as base } from '@playwright/test';
import { ProductsApi } from '../api/ProductsApi';
import { AuthApi } from '../api/AuthApi';

// Merge all API controller classes into a single unified 'test' object
export const test = base.extend({
  // Inject the ProductsApi controller instance into tests
  productsApi: async ({ request }, use) => {
    await use(new ProductsApi(request));
  },
  
  // Inject the AuthApi controller instance into tests
  authApi: async ({ request }, use) => {
    await use(new AuthApi(request));
  }
});

export { expect } from '@playwright/test';