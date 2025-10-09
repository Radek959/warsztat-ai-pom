import { Page, Locator } from "@playwright/test";

export class HeaderComponent {
  private readonly page: Page;
  private readonly cartLink: Locator;
  private readonly cartBadge: Locator;
  private readonly menuButton: Locator;
  private readonly logo: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartLink = page.locator(".shopping_cart_link");
    this.cartBadge = page.locator(".shopping_cart_badge");
    this.menuButton = page.locator(".bm-burger-button");
    this.logo = page.locator(".app_logo");
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async getCartItemCount(): Promise<string> {
    if (await this.cartBadge.isVisible()) {
      return (await this.cartBadge.textContent()) || "0";
    }
    return "0";
  }

  async openMenu(): Promise<void> {
    await this.menuButton.click();
  }

  async isCartBadgeVisible(): Promise<boolean> {
    return await this.cartBadge.isVisible();
  }

  async getLogoText(): Promise<string> {
    return (await this.logo.textContent()) || "";
  }
}
