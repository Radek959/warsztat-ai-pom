import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test.describe("Visual Tests - Simple Login Button", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.waitForLoginPageLoad();
  });

  test("should match login button default state", async ({ page }) => {
    const loginButton = await loginPage.getLoginButton();

    // Take screenshot of login button in default state
    await expect(loginButton).toHaveScreenshot("login-button-default.png");
  });

  test("should match login page full screenshot", async ({ page }) => {
    // Wait for page to fully load and stabilize
    await page.waitForLoadState("networkidle");

    // Take full page screenshot
    await expect(page).toHaveScreenshot("login-page-full.png");
  });

  test("should validate login button CSS properties", async ({ page }) => {
    const loginButton = await loginPage.getLoginButton();

    // Validate CSS properties based on the attached CSS
    await expect(loginButton).toHaveCSS(
      "background-color",
      "rgb(61, 220, 145)"
    );
    await expect(loginButton).toHaveCSS("border-radius", "4px");
    await expect(loginButton).toHaveCSS("color", "rgb(19, 35, 34)");
    await expect(loginButton).toHaveCSS("font-family", /DM Sans/);

    // Take screenshot for visual validation
    await expect(loginButton).toHaveScreenshot(
      "login-button-css-validated.png"
    );
  });
});
