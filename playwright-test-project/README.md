# Playwright Test Project

Automated tests for [SauceDemo](https://saucedemo.com/) written with Playwright: functional tests based on the Page Object Model and visual snapshot tests.

## Project Structure

```
playwright-test-project
├── components
├── fixtures
├── pages
├── tests
│   ├── login-pom.spec.ts
│   ├── saucedemo-pom.spec.ts
│   ├── visual-login.spec.ts
│   └── visual-simple.spec.ts
├── playwright.config.ts
├── package.json
└── README.md
```

## Getting Started

Dependencies are locked in the repository root, so install them there:

```
git clone https://github.com/Radek959/warsztat-ai-pom.git
cd warsztat-ai-pom
npm ci
npx playwright install chromium
```

Then run the tests from this directory:

```
cd playwright-test-project
npx playwright test
```

## Writing Tests

The tests are located in the `tests` directory. You can create new test files or modify existing ones to add more tests.

## Configuration

The Playwright configuration can be found in `playwright.config.ts`. You can customize the settings according to your needs.

## License

This project is licensed under the [MIT License](../LICENSE). See the exceptions in the [main README](../README.md).
