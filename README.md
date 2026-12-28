# 🎭 Projekt Testów Playwright - Warsztat AI

## 📋 Opis projektu

Kompleksowy projekt testów automatycznych wykonany podczas Warsztatów AI, zawierający:
- Testy funkcjonalne E2E
- Implementację wzorca Page Object Model (POM)
- Testy wizualne oparte na snapshotach
- Różne strategie testowania aplikacji webowych

## 🏗️ Struktura projektu

```
warsztat-ai-pom/
├── package.json               # Zależności (@playwright/test)
├── package-lock.json
└── playwright-test-project/   # Projekt z testami, tu uruchamiasz polecenia
    ├── playwright.config.ts
    ├── pages/                  # Page Object Model classes
    │   ├── BasePage.ts        # Klasa bazowa
    │   ├── LoginPage.ts       # Strona logowania
    │   ├── InventoryPage.ts   # Strona produktów
    │   └── CartPage.ts        # Strona koszyka
    ├── components/            # Komponenty wielokrotnego użytku
    │   └── HeaderComponent.ts # Komponent nagłówka
    ├── fixtures/              # Dane testowe
    │   └── testData.ts       # Centralne dane testowe
    ├── tests/                 # Pliki testowe i snapshoty
    │   ├── login-pom.spec.ts         # Testy logowania (POM)
    │   ├── saucedemo-pom.spec.ts     # Główne testy E2E (POM)
    │   ├── visual-login.spec.ts      # Testy wizualne (kompleksowe)
    │   └── visual-simple.spec.ts     # Testy wizualne (podstawowe)
    ├── POM-README.md             # Dokumentacja Page Object Model
    ├── VISUAL-TESTING-README.md  # Przewodnik po testach wizualnych
    └── VISUAL-TESTS-SUMMARY.md   # Podsumowanie testów wizualnych
```

## 🎯 Testowana aplikacja

**SauceDemo** (https://saucedemo.com/), publiczna strona do ćwiczeń:
- Logowanie użytkowników
- Lista produktów i sortowanie
- Zarządzanie koszykiem

## 🚀 Instalacja i uruchomienie

### Wymagania
- Node.js (v18+)
- npm
- Połączenie z internetem (testy otwierają publiczną stronę SauceDemo)

### Instalacja
```bash
# Klonowanie repozytorium
git clone https://github.com/Radek959/warsztat-ai-pom.git
cd warsztat-ai-pom

# Instalacja zależności (w głównym folderze repozytorium)
npm ci

# Instalacja przeglądarki Playwright
npx playwright install chromium
```

### Uruchamianie testów

Polecenia uruchamiaj w folderze `playwright-test-project`, bo tam jest konfiguracja Playwrighta:

```bash
cd playwright-test-project

# Lista testów, bez uruchamiania
npx playwright test --list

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

# Aktualizacja snapshotów
npx playwright test --project=visual-tests --update-snapshots
```

Snapshoty w repozytorium powstały w Windows (końcówka `win32`). W systemie macOS lub Linux pierwsze uruchomienie testów wizualnych zapisze nowe snapshoty i zgłosi błąd braku wzorca. Dopiero kolejne uruchomienie porówna z nimi widok strony.

### Potrzebujesz pomocy?

Odezwij się do mnie na LinkedInie lub Insta: 
- https://www.linkedin.com/in/rwasik/
- https://www.instagram.com/radwasik/

## 📄 Licencja

Kod projektu jest dostępny na [licencji MIT](./LICENSE).

Wyjątki:
- Snapshoty w `playwright-test-project/tests/` pokazują stronę SauceDemo. Prawa do jej wyglądu i treści należą do Sauce Labs.
- `playwright-test-project/playwright-report/index.html` to raport wygenerowany przez Playwright. Zawiera kod Playwrighta (Apache 2.0) i React (MIT).
