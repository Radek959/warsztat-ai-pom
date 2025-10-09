# Page Object Model Implementation for SauceDemo

## 📁 Struktura projektu po refaktoryzacji

```
playwright-test-project/
├── components/
│   └── HeaderComponent.ts          # Komponent nagłówka (wielokrotnego użytku)
├── fixtures/
│   └── testData.ts                 # Dane testowe i konfiguracja
├── pages/
│   ├── BasePage.ts                 # Klasa bazowa dla wszystkich stron
│   ├── LoginPage.ts                # Strona logowania
│   ├── InventoryPage.ts            # Strona listy produktów
│   └── CartPage.ts                 # Strona koszyka
└── tests/
    ├── saucedemo.spec.ts           # Stare testy (legacy approach)
    ├── saucedemo-pom.spec.ts       # Nowe testy z POM
    └── login-pom.spec.ts           # Testy logowania z POM
```

## 🔄 Porównanie podejść

### ❌ Stare podejście (Legacy)

```typescript
// Kod rozproszony, powtarzający się
await page.locator('[data-test="username"]').fill("standard_user");
await page.locator('[data-test="password"]').fill("secret_sauce");
await page.locator('[data-test="login-button"]').click();
```

### ✅ Nowe podejście (POM)

```typescript
// Czytelny, reużywalny kod
await loginPage.login("standard_user", "secret_sauce");
```

## 🏗️ Klasy Page Object Model

### BasePage

- Wspólna funkcjonalność dla wszystkich stron
- Metody nawigacji i podstawowe operacje

### LoginPage

- `login(username, password)` - logowanie
- `validateLoginForm()` - walidacja formularza
- `getErrorMessage()` - pobieranie komunikatów błędów

### InventoryPage

- `addProductToCart(product)` - dodawanie do koszyka
- `sortProducts(option)` - sortowanie produktów
- `openCart()` - przejście do koszyka
- `getAllProductNames()` - lista wszystkich produktów

### CartPage

- `removeItem(product)` - usuwanie z koszyka
- `checkout()` - przejście do checkout
- `validateProductInCart()` - walidacja produktu w koszyku

### HeaderComponent

- `openCart()` - otwieranie koszyka
- `getCartItemCount()` - liczba produktów w koszyku
- `openMenu()` - otwieranie menu

## 📊 Korzyści z Page Object Model

### 1. **Łatwość utrzymania**

- Zmiana selektora w jednym miejscu
- Centralne zarządzanie elementami strony

### 2. **Reużywalność**

- Komponenty można używać w wielu testach
- HeaderComponent jest dostępny na każdej stronie

### 3. **Czytelność**

- Testy opisują biznesowe scenariusze
- Ukryte szczegóły techniczne

### 4. **Skalowalność**

- Łatwe dodawanie nowych stron
- Konsystentna struktura projektu

## 🧪 Uruchamianie testów

```bash
# Uruchom nowe testy POM
npx playwright test tests/saucedemo-pom.spec.ts

# Uruchom testy logowania
npx playwright test tests/login-pom.spec.ts

# Uruchom stare testy (porównanie)
npx playwright test tests/saucedemo.spec.ts

# Uruchom wszystkie testy
npx playwright test
```

## 📈 Metryki porównawcze

| Aspekt              | Legacy  | POM    |
| ------------------- | ------- | ------ |
| Linie kodu w teście | ~50     | ~20    |
| Powtarzalność kodu  | Wysoka  | Niska  |
| Czytelność          | Średnia | Wysoka |
| Łatwość utrzymania  | Niska   | Wysoka |
| Reużywalność        | Niska   | Wysoka |

## 🚀 Następne kroki

1. **Dodaj więcej Page Objects:**

   - CheckoutStepOnePage
   - CheckoutStepTwoPage
   - ProductDetailPage

2. **Rozszerz komponenty:**

   - SideMenuComponent
   - FooterComponent
   - ProductCardComponent

3. **Dodaj Page Factory:**

   - Automatyczne zarządzanie instancjami stron

4. **Implementuj fluent interface:**
   - Metody chainable dla lepszej czytelności

## 🎯 Przykład użycia

```typescript
test("complete shopping flow", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);

  await loginPage.navigate();
  await loginPage.login("standard_user", "secret_sauce");

  await inventoryPage.addProductToCart("sauce-labs-backpack");
  await inventoryPage.openCart();

  await cartPage.validateProductInCart(
    "Sauce Labs Backpack",
    "$29.99",
    "carry.allTheThings()"
  );
  await cartPage.checkout();
});
```

Implementacja Page Object Model znacząco poprawia jakość, czytelność i łatwość utrzymania testów automatycznych.
