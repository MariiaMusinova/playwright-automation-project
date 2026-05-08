// tests/ui/login.spec.js
import { test, expect } from '../../fixtures/fixtures';
import { testData } from '../../data/testData';

test('Login with valid credentials', async ({ loginPage }) => {
  // Open the login page
  await loginPage.open();

  // Enter correct email and password to log in
  await loginPage.login(testData.validUser);

  // Verify that the user successfully reached the dashboard
  await loginPage.verifySuccessfulLogin(testData.validUser);
});

test('Login with invalid credentials', async ({ loginPage }) => {
  // Open the login page
  await loginPage.open();

  // Enter incorrect email and password
  await loginPage.login(testData.invalidUser);

  // Verify that the proper error message is displayed
  await loginPage.verifyLoginError();
});