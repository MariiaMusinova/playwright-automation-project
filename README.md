# Testing Site - Playwright Project

A comprehensive automated testing suite built with Playwright for hybrid (UI + API) web application testing on automationexercise.com.

## Project Structure

```text
.
├── .github/
│   └── copilot-instructions.md    # GitHub Copilot instructions
├── api/                           # API interaction classes (Controllers)
│   ├── AuthApi.js                 # Authentication API endpoints
│   ├── ProductsApi.js             # Products API endpoints
│   └── UsersApi.js                # Users API endpoints
├── data/
│   └── testData.js                # Shared test data repository
├── fixtures/                      # Playwright custom fixtures (Composition) 
│   ├── api.fixtures.js            # Unified API test fixtures
│   └── fixtures.js                # Shared UI test fixtures with ad-blocking logic
├── pages/                         # Page Object Models (UI)
│   ├── CartPage.js                # Shopping cart page object model
│   ├── LoginPage.js               # Login page object model
│   └── ProductsPage.js            # Products page object model
├── playwright-report/             # Generated HTML test reports (Git ignored)
├── test-results/                  # Test execution artifacts (screenshots/videos)
├── tests/                         # Test specifications directory
│   ├── api/                       # API Test Suite
│   │   ├── auth/
│   │   │   └── login-api.spec.js  # Authentication API tests
│   │   └── products/
│   │       └── products-list.spec.js # Products API tests
│   └── ui/                        # UI Test Suite
│       ├── add-product-to-cart.spec.js # Shopping cart UI tests
│       └── login.spec.js          # Login UI tests
├── utils/                         # Utility functions
├── package.json                   # Project dependencies and custom scripts
├── playwright.config.js           # Central Playwright configuration with isolated projects
└── README.md                      # This file
```

## Installation

1. Clone the repository and install all required project dependencies:
   ```bash
   npm install
   ```

2. Install Playwright browser binaries:
   ```bash
   npx playwright install
   ```

## Usage

Run all test projects (UI and API suites sequentially):
```bash
npx playwright test
```

Run only the API test project (Fast, headless HTTP requests):
```bash
npx playwright test --project=api
# Or using shortcut: npm run test:api
```

Run only the UI test project (Includes network-level ad and cookie banner blocking):
```bash
npx playwright test --project=ui-chrome
# Or using shortcut: npm run test:ui-chrome
```

Run a specific test specification file:
```bash
npx playwright test tests/ui/add-product-to-cart.spec.js --project=ui-chrome
```

### Advanced Execution Modes

Run tests with UI interactive mode:
```bash
npx playwright test --ui
```

Run tests in headed browser mode:
```bash
npx playwright test --project=ui-chrome --headed
```

Run tests in step-by-step debug mode:
```bash
npx playwright test tests/ui/login.spec.js --project=ui-chrome --debug
```

View the generated HTML test execution report:
```bash
npx playwright show-report
```

## Configuration

The `playwright.config.js` file is optimized for independent multi-project execution and includes:
- **Base URL**: `https://automationexercise.com`
- **Global Timeout**: 30 seconds per individual test
- **Expect Timeout**: 5 seconds for assertion checks
- **Artifacts**: Screenshots and videos are captured `only-on-failure`
- **Trace Collection**: Captured automatically `on-first-retry`
- **Test ID Attribute**: Configured to use `data-qa` for robust element location
- **Network Interception**: Built-in `page.route` filter within `fixtures.js` to abort third-party Google ads, trackers, and Funding Choices cookie popups on the network layer for maximum test execution speed and stability.
- **Projects**: 
  - `api`: Runs lightweight backend API automation tests independently without spinning up a browser.
  - `ui-chrome`: Runs UI frontend automation tests inside an isolated Chromium environment with a fully responsive DOM setup.

## Architecture & Design Patterns

- **Page Object Model (POM)**: UI layers are encapsulated inside isolated Page classes (`LoginPage`, `ProductsPage`, `CartPage`) ensuring low-maintenance tests.
- **API Controller Pattern**: API endpoints are organized into clean service objects (`AuthApi`, `ProductsApi`, `UsersApi`) receiving the Playwright `request` context wrapper.
- **Fixture Composition**: Custom fixtures (`fixtures.js` and `api.fixtures.js`) extend the base Playwright execution context. This automatically injects controller and page instances directly into test arguments, eliminating repetitive object initialization (`new Page()`) inside tests.

## License

MIT