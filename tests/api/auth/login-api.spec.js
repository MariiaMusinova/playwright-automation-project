// tests/api/auth/login-api.spec.js
import { test, expect } from '../../../fixtures/api.fixtures';
import { testData } from '../../../data/testData';

test.describe('Auth API Tests', () => {

  test('Verify successful login via API', async ({ authApi }) => {
    // Submit valid user credentials to the authentication endpoint
    const response = await authApi.login(testData.validUser);

    // Verify the HTTP baseline response code is 200 OK
    expect(response.status()).toBe(200);

    const body = await response.json();
    
    // Assert nested application status codes match successful authentication rules
    expect(body.responseCode).toBe(200);
    expect(body.message).toBe('User exists!');
  });

  test('Verify login fails with invalid credentials', async ({ authApi }) => {
    // Submit incorrect user data to the authentication endpoint
    const response = await authApi.login(testData.invalidUser);

    // Verify the server handles errors gracefully with an HTTP 200 wrapper
    expect(response.status()).toBe(200);

    const body = await response.json();

    // Assert internal server codes register a 404 user absence state
    expect(body.responseCode).toBe(404);
    expect(body.message).toBe('User not found!');
  });
});