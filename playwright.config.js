import { defineConfig } from '@playwright/test';

export default defineConfig({
  // Global directory where all test files are stored
  testDir: './tests',

  use: {
    // Shared base URL for both UI and API testing projects
    baseURL: 'https://automationexercise.com',
    // Custom test attribute to locate elements efficiently
    testIdAttribute: 'data-qa'
  },

  projects: [
    {
      /* 
         1. UI Testing Project 
         Runs browser-based tests using Chromium and ignores API test suites.
      */
      name: 'ui-chrome',
      testMatch: /.*\.spec\.js/,
      testIgnore: /.*api.*/, 
      use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure'
      }
    },
    {
      /* 
         2. API Testing Project 
         Runs lightweight backend automation tests located in the api directory.
      */
      name: 'api',
      testMatch: /.*api.*\.spec\.js/, 
      use: {
        // No browser configuration required for raw HTTP requests
      }
    }
  ]
});