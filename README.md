# 🎭 Projekt Testów Playwright - Warsztat AI

## 📋 Opis projektu

Kompleksowy projekt testów automatycznych wykonany podczas Warsztatów AI, zawierający:
- Testy funkcjonalne E2E
- Implementację wzorca Page Object Model (POM)
- Testy wizualne oparte na snapshotach
- Różne strategie testowania aplikacji webowych

## 🏗️ Struktura projektu

```
playwright-test-project/
├── pages/                  # Page Object Model classes
│   ├── BasePage.ts        # Klasa bazowa
│   ├── LoginPage.ts       # Strona logowania
│   ├── InventoryPage.ts   # Strona produktów
│   └── CartPage.ts        # Strona koszyka
├── components/            # Komponenty wielokrotnego użytku
│   └── HeaderComponent.ts # Komponent nagłówka
├── fixtures/              # Dane testowe
│   └── testData.ts       # Centralne dane testowe
├── tests/                 # Pliki testowe
│   ├── login-pom.spec.ts         # Testy logowania (POM)
│   ├── saucedemo-pom.spec.ts     # Główne testy E2E (POM)
│   ├── visual-login.spec.ts      # Testy wizualne (kompleksowe)
│   └── visual-simple.spec.ts     # Testy wizualne (podstawowe)
└── docs/                  # Dokumentacja
    ├── VISUAL-TESTS-SUMMARY.md   # Podsumowanie testów wizualnych
    └── POM-README.md             # Dokumentacja Page Object Model
```

## 🎯 Testowane aplikacje

### 1. **SauceDemo** (https://saucedemo.com/)
- Logowanie użytkowników
- Funkcjonalność e-commerce
- Zarządzanie koszykiem
- Proces checkout

### 2. **The Internet** (https://the-internet.herokuapp.com/)
- Dynamiczne dodawanie/usuwanie elementów
- Interakcje z DOM

### 3. **Example.com** (https://example.com/)
- Podstawowe testy nagłówków

## 🚀 Instalacja i uruchomienie

### Wymagania
- Node.js (v18+)
- npm lub yarn

### Instalacja
```bash
# Klonowanie repozytorium
git clone <repository-url>
cd playwright-test-project

# Instalacja zależności
npm install

# Instalacja przeglądarek Playwright
npx playwright install
```

### Uruchamianie testów

```bash
# Wszystkie testy
npm test

# Testy POM
npx playwright test login-pom.spec.ts saucedemo-pom.spec.ts

# Testy wizualne
npx playwright test visual-simple.spec.ts

# Testy w trybie UI
npx playwright test --ui

# Testy z widoczną przeglądarką
npx playwright test --headed

# Generowanie nowych snapshotów
npx playwright test
```

### Potrzebujesz pomocy?

Odezwij się do mnie na LinkedInie lub Insta: 
- https://www.linkedin.com/in/rwasik/
- https://www.instagram.com/radwasik/
