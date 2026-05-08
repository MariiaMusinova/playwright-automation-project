// pages/CartPage.js
import { expect } from '@playwright/test';

export class CartPage {

  constructor(page) {
    this.page = page;
  }

  // Find the product link inside the cart table by its name
  getProductInCart(productName) {
    return this.page.getByRole('link', {
      name: productName
    });
  }

  // Locate the specific table row containing the product and find its price element
  getProductPrice(productName) {
    return this.page.locator('tr', {
      has: this.getProductInCart(productName)
    }).locator('.cart_price');
  }

  // Verify that the product is visible in the shopping cart
  async verifyProductAdded(productName) {
    await expect(
      this.getProductInCart(productName)
    ).toBeVisible();
  }

  // Verify that the product price in the cart matches the expected value
  async verifyProductPrice(productName, expectedPrice) {
    await expect(this.getProductPrice(productName))
      .toContainText(expectedPrice);
  }
}