import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { TEST_DATA } from "../fixtures/testData";

test.describe("Visual Tests - Login Page Snapshots", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.waitForLoginPageLoad();
  });

  test("should match login page snapshot - full page", async ({ page }) => {
    // Wait for page to fully load and stabilize
    await page.waitForLoadState("networkidle");

    // Take full page screenshot
    await expect(page).toHaveScreenshot("login-page-full.png");
  });

  test("should match login button snapshot - default state", async ({
    page,
  }) => {
    const loginButton = await loginPage.getLoginButton();

    // Take screenshot of login button in default state
    await expect(loginButton).toHaveScreenshot("login-button-default.png");
  });

  test("should match login button snapshot - hover state", async ({ page }) => {
    const loginButton = await loginPage.getLoginButton();

    // Hover over the login button
    await loginPage.hoverLoginButton();

    // Wait a moment for hover effects
    await page.waitForTimeout(100);

    // Take screenshot of login button in hover state
    await expect(loginButton).toHaveScreenshot("login-button-hover.png");
  });

  test("should match login form snapshot - empty state", async ({ page }) => {
    const loginForm = await loginPage.getLoginForm();

    // Take screenshot of empty login form
    await expect(loginForm).toHaveScreenshot("login-form-empty.png");
  });

  test("should match login form snapshot - username filled", async ({
    page,
  }) => {
    const loginForm = await loginPage.getLoginForm();

    // Fill only username
    await loginPage.fillUsernameOnly(TEST_DATA.users.standard.username);

    // Take screenshot with username filled
    await expect(loginForm).toHaveScreenshot("login-form-username-filled.png");
  });

  test("should match login form snapshot - both fields filled", async ({
    page,
  }) => {
    const loginForm = await loginPage.getLoginForm();

    // Fill both fields
    await loginPage.fillUsernameOnly(TEST_DATA.users.standard.username);
    await loginPage.fillPasswordOnly(TEST_DATA.users.standard.password);

    // Take screenshot with both fields filled
    await expect(loginForm).toHaveScreenshot("login-form-both-filled.png");
  });

  test("should match login form snapshot - username field focused", async ({
    page,
  }) => {
    const loginForm = await loginPage.getLoginForm();

    // Focus username input
    await loginPage.focusUsernameInput();

    // Wait for focus effects
    await page.waitForTimeout(100);

    // Take screenshot with username field focused
    await expect(loginForm).toHaveScreenshot("login-form-username-focused.png");
  });

  test("should match login form snapshot - password field focused", async ({
    page,
  }) => {
    const loginForm = await loginPage.getLoginForm();

    // Focus password input
    await loginPage.focusPasswordInput();

    // Wait for focus effects
    await page.waitForTimeout(100);

    // Take screenshot with password field focused
    await expect(loginForm).toHaveScreenshot("login-form-password-focused.png");
  });

  test("should match login form snapshot - error state", async ({ page }) => {
    const loginForm = await loginPage.getLoginForm();

    // Attempt login with invalid credentials to trigger error
    await loginPage.login("invalid_user", "invalid_password");

    // Wait for error message to appear
    await page.waitForTimeout(500);

    // Take screenshot with error message
    await expect(loginForm).toHaveScreenshot("login-form-error-state.png");
  });

  test("should match login form snapshot - locked user error", async ({
    page,
  }) => {
    const loginForm = await loginPage.getLoginForm();

    // Attempt login with locked user
    await loginPage.login(
      TEST_DATA.users.locked.username,
      TEST_DATA.users.locked.password
    );

    // Wait for error message to appear
    await page.waitForTimeout(500);

    // Take screenshot with locked user error
    await expect(loginForm).toHaveScreenshot(
      "login-form-locked-user-error.png"
    );
  });

  test("should match login container snapshot - full container", async ({
    page,
  }) => {
    const loginContainer = await loginPage.getLoginContainer();

    // Take screenshot of entire login container
    await expect(loginContainer).toHaveScreenshot("login-container-full.png");
  });

  test("should match login page snapshot - different viewport sizes", async ({
    page,
  }) => {
    // Test desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.waitForTimeout(200);
    await expect(page).toHaveScreenshot("login-page-desktop-1920x1080.png");

    // Test tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(200);
    await expect(page).toHaveScreenshot("login-page-tablet-768x1024.png");

    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(200);
    await expect(page).toHaveScreenshot("login-page-mobile-375x667.png");
  });

  test("should match login button snapshot - different states sequence", async ({
    page,
  }) => {
    const loginButton = await loginPage.getLoginButton();

    // Default state
    await expect(loginButton).toHaveScreenshot("button-sequence-1-default.png");

    // Hover state
    await loginPage.hoverLoginButton();
    await page.waitForTimeout(100);
    await expect(loginButton).toHaveScreenshot("button-sequence-2-hover.png");

    // Click state (mousedown)
    await loginButton.dispatchEvent("mousedown");
    await page.waitForTimeout(50);
    await expect(loginButton).toHaveScreenshot("button-sequence-3-active.png");

    // Release (mouseup)
    await loginButton.dispatchEvent("mouseup");
    await page.waitForTimeout(50);
    await expect(loginButton).toHaveScreenshot(
      "button-sequence-4-after-click.png"
    );
  });

  test("should detect visual regressions in login button styling", async ({
    page,
  }) => {
    const loginButton = await loginPage.getLoginButton();

    // Validate that the button has the expected CSS classes
    await expect(loginButton).toHaveClass(/submit-button/);
    await expect(loginButton).toHaveClass(/btn_action/);

    // Validate specific CSS properties
    await expect(loginButton).toHaveCSS(
      "background-color",
      "rgb(61, 220, 145)"
    );
    await expect(loginButton).toHaveCSS("border-radius", "4px");
    await expect(loginButton).toHaveCSS("color", "rgb(19, 35, 34)");

    // Take final snapshot for visual regression testing
    await expect(loginButton).toHaveScreenshot(
      "login-button-css-validation.png"
    );
  });
});
