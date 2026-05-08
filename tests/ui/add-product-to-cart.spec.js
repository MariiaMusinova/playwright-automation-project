// tests/ui/add-product-to-cart.spec.js
import { test } from '../../fixtures/fixtures';
import { products } from '../../data/testData';

test('User can add product to cart and verify it', async ({ productsPage, cartPage }) => {
  // Open the products catalog page
  await productsPage.openProductsPage();

  // Add the first available product to the cart
  await productsPage.addFirstProductToCart();

  // Navigate to the shopping cart page
  await productsPage.openCart();

  // Verify that the product is visible in the cart
  await cartPage.verifyProductAdded(
    products.firstProduct.name
  );

  // Verify that the product price in the cart is correct
  await cartPage.verifyProductPrice(
    products.firstProduct.name,
    products.firstProduct.price
  );
});