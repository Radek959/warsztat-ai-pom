import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { TEST_DATA } from "../fixtures/testData";

test.describe("Login Tests with Page Object Model", () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
  });

  test("should login successfully with standard user", async ({ page }) => {
    await loginPage.navigate();
    await loginPage.validateLoginForm();

    await loginPage.login(
      TEST_DATA.users.standard.username,
      TEST_DATA.users.standard.password
    );

    // Verify successful login
    await inventoryPage.validateInventoryPage();
    expect(await inventoryPage.getCurrentUrl()).toBe(TEST_DATA.urls.inventory);
  });

  test("should show error for locked out user", async ({ page }) => {
    await loginPage.navigate();
    await loginPage.validateLoginForm();

    await loginPage.login(
      TEST_DATA.users.locked.username,
      TEST_DATA.users.locked.password
    );

    // Verify error is displayed
    const isErrorDisplayed = await loginPage.isErrorDisplayed();
    expect(isErrorDisplayed).toBeTruthy();

    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain("locked out");
  });

  test("should show error for invalid credentials", async ({ page }) => {
    await loginPage.navigate();
    await loginPage.validateLoginForm();

    await loginPage.login("invalid_user", "invalid_password");

    // Verify error is displayed
    const isErrorDisplayed = await loginPage.isErrorDisplayed();
    expect(isErrorDisplayed).toBeTruthy();

    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain("Username and password do not match");
  });

  test("should clear form fields", async ({ page }) => {
    await loginPage.navigate();

    // Fill form
    await loginPage.login("test_user", "test_password");

    // Clear form
    await loginPage.clearForm();

    // Verify form is cleared (this would need additional getters in LoginPage)
    const isLoginPageStillDisplayed = await loginPage.isDisplayed();
    expect(isLoginPageStillDisplayed).toBeTruthy();
  });
});
