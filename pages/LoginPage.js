// pages/LoginPage.js
import { expect } from '@playwright/test';

export class LoginPage {
  constructor(page) {
    this.page = page;

    // Form input and button locators
    this.emailInput = page.getByTestId('login-email');
    this.passwordInput = page.getByTestId('login-password');
    this.loginButton = page.getByTestId('login-button');

    // Validation messages locators
    this.loggedUserText = page.getByText('Logged in as');
    this.errorMessage = page.getByText(
      'Your email or password is incorrect!'
    );
  }

  // Navigate to the login page section
  async open() {
    await this.page.goto('/login');
  }

  // Execute user authentication form steps
  async login(user) {
    await this.emailInput.fill(user.email);
    await this.passwordInput.fill(user.password);
    await this.loginButton.click();
  }

  // Assert that user is logged in with the correct profile name
  async verifySuccessfulLogin(user) {
    await expect(this.loggedUserText).toHaveText(
      `Logged in as ${user.name}`
    );
  }

  // Assert that the proper credential error feedback is displayed
  async verifyLoginError() {
    await expect(this.errorMessage).toBeVisible();
  }
}