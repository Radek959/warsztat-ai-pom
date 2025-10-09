import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";
import { TEST_DATA } from "../fixtures/testData";

test.describe("SauceDemo E2E Tests with Page Object Model", () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    // Login before each test
    await loginPage.navigate();
    await loginPage.validateLoginForm();
    await loginPage.login(
      TEST_DATA.users.standard.username,
      TEST_DATA.users.standard.password
    );
    await inventoryPage.validateInventoryPage();
  });

  test("should complete full shopping flow using POM", async ({ page }) => {
    // Add product to cart
    await inventoryPage.addProductToCart(TEST_DATA.products.backpack.selector);

    // Verify product was added
    const isProductAdded = await inventoryPage.isProductAddedToCart(
      TEST_DATA.products.backpack.selector
    );
    expect(isProductAdded).toBeTruthy();

    // Verify cart count
    const cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe("1");

    // Go to cart
    await inventoryPage.openCart();
    await cartPage.validateCartPage();

    // Verify product in cart
    const cartItemCount = await cartPage.getCartItemCount();
    expect(cartItemCount).toBe(1);

    await cartPage.validateProductInCart(
      TEST_DATA.products.backpack.name,
      TEST_DATA.products.backpack.price,
      TEST_DATA.products.backpack.description
    );

    // Verify product quantity
    const quantity = await cartPage.getProductQuantity(
      TEST_DATA.products.backpack.name
    );
    expect(quantity).toBe("1");

    // Verify checkout button is available
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();
  });

  test("should handle product removal using POM", async ({ page }) => {
    // Add product to cart
    await inventoryPage.addProductToCart(TEST_DATA.products.backpack.selector);

    // Go to cart
    await inventoryPage.openCart();
    await cartPage.validateCartPage();

    // Remove product from cart
    await cartPage.removeItem(TEST_DATA.products.backpack.selector);

    // Verify cart is empty
    const isEmpty = await cartPage.isCartEmpty();
    expect(isEmpty).toBeTruthy();

    // Verify cart badge is not visible
    const cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe("0");
  });

  test("should handle multiple products using POM", async ({ page }) => {
    // Add multiple products
    await inventoryPage.addProductToCart(TEST_DATA.products.backpack.selector);
    await inventoryPage.addProductToCart(TEST_DATA.products.bikeLight.selector);
    await inventoryPage.addProductToCart(TEST_DATA.products.tshirt.selector);

    // Verify cart count
    const cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe("3");

    // Go to cart
    await inventoryPage.openCart();
    await cartPage.validateCartPage();

    // Verify all products in cart
    const cartItemCount = await cartPage.getCartItemCount();
    expect(cartItemCount).toBe(3);

    const productNames = await cartPage.getProductNames();
    expect(productNames).toContain(TEST_DATA.products.backpack.name);
    expect(productNames).toContain(TEST_DATA.products.bikeLight.name);
    expect(productNames).toContain(TEST_DATA.products.tshirt.name);
  });

  test("should handle product sorting using POM", async ({ page }) => {
    // Test sorting functionality
    await inventoryPage.sortProducts("Price (low to high)");

    // Get all product names after sorting
    const sortedProducts = await inventoryPage.getAllProductNames();
    expect(sortedProducts.length).toBeGreaterThan(0);

    // Verify first product is the cheapest (based on known data)
    expect(sortedProducts[0]).toContain("Onesie"); // $7.99 is the cheapest
  });

  test("should navigate between pages using POM", async ({ page }) => {
    // Add product
    await inventoryPage.addProductToCart(TEST_DATA.products.backpack.selector);

    // Go to cart
    await inventoryPage.openCart();
    await cartPage.validateCartPage();

    // Continue shopping
    await cartPage.continueShopping();
    await inventoryPage.validateInventoryPage();

    // Verify we're back on inventory page and product is still in cart
    const cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe("1");
  });
});
