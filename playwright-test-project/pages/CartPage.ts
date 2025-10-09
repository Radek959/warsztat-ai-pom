import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { HeaderComponent } from "../components/HeaderComponent";

export class CartPage extends BasePage {
  private readonly cartItems: Locator;
  private readonly checkoutButton: Locator;
  private readonly continueShoppingButton: Locator;
  private readonly pageTitle: Locator;
  private readonly headerComponent: HeaderComponent;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator(".cart_item");
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator(
      '[data-test="continue-shopping"]'
    );
    this.pageTitle = page.locator(".title");
    this.headerComponent = new HeaderComponent(page);
  }

  async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  async removeItem(productName: string): Promise<void> {
    const selector = `[data-test="remove-${productName
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[()]/g, "")}"]`;
    const removeButton = this.page.locator(selector);
    await removeButton.click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async validateCartPage(): Promise<void> {
    await expect(this.pageTitle).toHaveText("Your Cart");
    await expect(this.checkoutButton).toBeVisible();
    await expect(this.continueShoppingButton).toBeVisible();
  }

  async getProductNames(): Promise<string[]> {
    const nameElements = this.page.locator(".inventory_item_name");
    const count = await nameElements.count();
    const names: string[] = [];

    for (let i = 0; i < count; i++) {
      const name = await nameElements.nth(i).textContent();
      if (name) names.push(name);
    }

    return names;
  }

  async getProductQuantity(productName: string): Promise<string> {
    const cartItem = this.page.locator(".cart_item", { hasText: productName });
    const quantityElement = cartItem.locator(".cart_quantity");
    return (await quantityElement.textContent()) || "0";
  }

  async getProductPrice(productName: string): Promise<string> {
    const cartItem = this.page.locator(".cart_item", { hasText: productName });
    const priceElement = cartItem.locator(".inventory_item_price");
    return (await priceElement.textContent()) || "";
  }

  async isCartEmpty(): Promise<boolean> {
    const itemCount = await this.getCartItemCount();
    return itemCount === 0;
  }

  async validateProductInCart(
    productName: string,
    price: string,
    description: string
  ): Promise<void> {
    const cartItem = this.page.locator(".cart_item", { hasText: productName });
    await expect(cartItem.locator(".inventory_item_name")).toHaveText(
      productName
    );
    await expect(cartItem.locator(".inventory_item_desc")).toContainText(
      description
    );
    await expect(cartItem.locator(".inventory_item_price")).toHaveText(price);
  }
}
