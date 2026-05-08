// tests/api/products/products-list.spec.js
import { test, expect } from '../../../fixtures/api.fixtures'; 
import { products } from '../../../data/testData';

test('Verify product exists in products list', async ({ productsApi }) => {
  // Execute a GET request to extract the current products catalog
  const response = await productsApi.getProductsList();

  // Validate the baseline HTTP communication status code
  expect(response.status()).toBe(200);

  const body = await response.json();

  // Filter the application JSON payload to match the expected catalog item
  const product = body.products.find(
    item => item.name === products.firstProduct.name
  );

  // Assert that the specified product record is successfully found
  expect(product).toBeTruthy();

  // Assert that the found product details contain the exact expected price
  expect(product.price).toContain(
    products.firstProduct.price
  );
});