import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async navigate(): Promise<void> {
    await super.navigate("https://saucedemo.com");
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getErrorMessage(): Promise<string> {
    return (await this.errorMessage.textContent()) || "";
  }

  async isDisplayed(): Promise<boolean> {
    return await this.loginButton.isVisible();
  }

  async validateLoginForm(): Promise<void> {
    await expect(this.page).toHaveTitle("Swag Labs");
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async isErrorDisplayed(): Promise<boolean> {
    return await this.errorMessage.isVisible();
  }

  async clearForm(): Promise<void> {
    await this.usernameInput.clear();
    await this.passwordInput.clear();
  }

  // Visual testing methods
  async getLoginButton(): Promise<Locator> {
    return this.loginButton;
  }

  async getLoginForm(): Promise<Locator> {
    return this.page.locator(".login_wrapper-inner");
  }

  async getLoginContainer(): Promise<Locator> {
    return this.page.locator(".login_container");
  }

  async waitForLoginPageLoad(): Promise<void> {
    await this.loginButton.waitFor({ state: "visible" });
    await this.usernameInput.waitFor({ state: "visible" });
    await this.passwordInput.waitFor({ state: "visible" });
  }

  async hoverLoginButton(): Promise<void> {
    await this.loginButton.hover();
  }

  async focusUsernameInput(): Promise<void> {
    await this.usernameInput.focus();
  }

  async focusPasswordInput(): Promise<void> {
    await this.passwordInput.focus();
  }

  async fillUsernameOnly(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }

  async fillPasswordOnly(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }
}
