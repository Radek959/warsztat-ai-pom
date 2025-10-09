import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { HeaderComponent } from "../components/HeaderComponent";

export class InventoryPage extends BasePage {
  private readonly productCards: Locator;
  private readonly sortDropdown: Locator;
  private readonly pageTitle: Locator;
  private readonly headerComponent: HeaderComponent;

  constructor(page: Page) {
    super(page);
    this.productCards = page.locator(".inventory_item");
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.pageTitle = page.locator(".title");
    this.headerComponent = new HeaderComponent(page);
  }

  async addProductToCart(productName: string): Promise<void> {
    const selector = `[data-test="add-to-cart-${productName
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[()]/g, "")}"]`;
    const addButton = this.page.locator(selector);
    await expect(addButton).toBeVisible();
    await addButton.click();
  }

  async removeProductFromCart(productName: string): Promise<void> {
    const selector = `[data-test="remove-${productName
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[()]/g, "")}"]`;
    const removeButton = this.page.locator(selector);
    await removeButton.click();
  }

  async sortProducts(sortOption: string): Promise<void> {
    await this.sortDropdown.selectOption(sortOption);
  }

  async clickProductTitle(productName: string): Promise<void> {
    await this.page.locator(`text=${productName}`).first().click();
  }

  async getProductCount(): Promise<number> {
    return await this.productCards.count();
  }

  async getCartItemCount(): Promise<string> {
    return await this.headerComponent.getCartItemCount();
  }

  async openCart(): Promise<void> {
    await this.headerComponent.openCart();
  }

  async validateInventoryPage(): Promise<void> {
    await expect(this.pageTitle).toHaveText("Products");
    await expect(this.productCards.first()).toBeVisible();
  }

  async getProductPrice(productName: string): Promise<string> {
    const productCard = this.page.locator(".inventory_item", {
      hasText: productName,
    });
    const priceElement = productCard.locator(".inventory_item_price");
    return (await priceElement.textContent()) || "";
  }

  async isProductAddedToCart(productName: string): Promise<boolean> {
    const selector = `[data-test="remove-${productName
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[()]/g, "")}"]`;
    return await this.page.locator(selector).isVisible();
  }

  async getAllProductNames(): Promise<string[]> {
    const nameElements = this.page.locator(".inventory_item_name");
    const count = await nameElements.count();
    const names: string[] = [];

    for (let i = 0; i < count; i++) {
      const name = await nameElements.nth(i).textContent();
      if (name) names.push(name);
    }

    return names;
  }
}
