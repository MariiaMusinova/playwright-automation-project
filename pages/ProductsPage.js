// pages/ProductsPage.js
export class ProductsPage {

  constructor(page) {
    this.page = page;

    // Locator for the first product's static add-to-cart button
    this.firstAddToCartButton = page
      .locator('.productinfo .add-to-cart')
      .first();

    // Locator for the cart link strictly inside the success confirmation modal
    this.viewCartLink = page
      .locator('#cartModal')
      .getByRole('link', { name: 'View Cart' });
  }

  // Navigate to the products catalog page
  async openProductsPage() {
    await this.page.goto('/products');
    
    // Ensure the main products block is fully rendered on the screen
    await this.page.waitForSelector('.features_items', { state: 'visible', timeout: 10000 });
  }

  // Add the first visible product from the listing to the shopping cart
  async addFirstProductToCart() {
    await this.firstAddToCartButton.scrollIntoViewIfNeeded();
    
    // Force click to guarantee actionability even if background processes lag
    await this.firstAddToCartButton.click({ force: true });
  }

  // Open the shopping cart view from the popup modal
  async openCart() {
    await this.viewCartLink.waitFor({ state: 'visible', timeout: 5000 });
    await this.viewCartLink.click();
  }
}