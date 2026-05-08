// fixtures/fixtures.js
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

// Extend base test to include all Page Object Models and global page overrides
export const test = base.extend({
  // Inject the LoginPage instance into UI tests
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  // Inject the ProductsPage instance into UI tests
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  // Inject the CartPage instance into UI tests
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  // Global page override for ad-blocking and layout stabilization
  page: async ({ page }, use) => {
    /* 
       Refined Network-Level Block:
       We specifically target and block only Google Ads, DoubleClick trackers, 
       and Funding Choices scripts that generate the cookie consent banner.
       This leaves core system scripts like jQuery intact so buttons remain clickable.
    */
    await page.route('**/*', (route) => {
      const url = route.request().url();
      
      if (
        url.includes('doubleclick') || 
        url.includes('fundingchoices') || 
        url.includes('pagead') || 
        url.includes('securepubads') ||
        url.includes('google-analytics')
      ) {
        return route.abort(); // Drops the connection to the ad/consent server
      }
      
      return route.continue(); // Allows the core site assets to load normally
    });

    /* 
       DOM-Level Safeguard:
       Injects global CSS before any page code executes. This immediately hides 
       the popup elements if they somehow bypass the network filter, and forces 
       the webpage layout to remain completely scrollable.
    */
    await page.addInitScript(() => {
      const style = document.createElement('style');
      style.innerHTML = `
        .fc-consent-root, .fc-dialog-overlay, div[id^="google_ads"] { display: none !important; }
        body, html { overflow: auto !important; position: static !important; }
      `;
      document.head.append(style);
    });

    // Pass the fully configured and protected page instance to the tests
    await use(page);
  }
});

export { expect } from '@playwright/test';