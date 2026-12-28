# Visual Testing Guide - SauceDemo Login Page

## 📸 Testy wizualne oparte na snapshotach

Testy wizualne w `visual-login.spec.ts` sprawdzają różne stany i aspekty strony logowania SauceDemo.

## 🎯 Zakres testów wizualnych

### 1. **Snapshots przycisku Login**

- **Default state** - domyślny wygląd przycisku
- **Hover state** - przycisk po najechaniu myszą
- **Active state** - przycisk podczas kliknięcia
- **CSS validation** - sprawdzenie właściwości CSS

### 2. **Snapshots formularza logowania**

- **Empty form** - pusty formularz
- **Username filled** - wypełnione tylko pole username
- **Both fields filled** - oba pola wypełnione
- **Username focused** - pole username w focus
- **Password focused** - pole password w focus
- **Error states** - różne stany błędów

### 3. **Snapshots całej strony**

- **Full page** - cała strona logowania
- **Different viewports** - różne rozmiary ekranu
- **Login container** - kontener logowania

## 🎨 Szczegóły CSS przycisku Login

Na podstawie analizy kodu CSS, przycisk Login ma następujące właściwości:

```css
.submit-button {
  background-color: #3ddc91; /* Zielony kolor tła */
  border: 4px solid #3ddc91; /* Zielona ramka */
  border-radius: 4px; /* Zaokrąglone rogi */
  color: #132322; /* Ciemny tekst */
  font-size: 16px; /* Rozmiar czcionki */
  font-family: "DM Sans", Arial; /* Czcionka */
  padding: 10px 30px; /* Wewnętrzne marginesy */
  width: 100%; /* Szerokość 100% */
  cursor: pointer; /* Kursor pointer */
}

.btn_action {
  background-color: #3ddc91;
  border-radius: 4px;
  color: #132322;
}
```

## 🚀 Uruchamianie testów wizualnych

### Pierwsze uruchomienie (generowanie baseline)

```bash
cd playwright-test-project
npx playwright test visual-login.spec.ts --project=visual-tests
```

### Uruchamianie z porównaniem

```bash
npx playwright test visual-login.spec.ts --project=visual-tests
```

### Aktualizacja snapshotów

```bash
npx playwright test visual-login.spec.ts --project=visual-tests --update-snapshots
```

### Uruchamianie w trybie headed (z widoczną przeglądarką)

```bash
npx playwright test visual-login.spec.ts --project=visual-tests --headed
```

## 📁 Struktura snapshotów

Snapshots są zapisywane w folderze:

```
tests/visual-login.spec.ts-snapshots/
├── login-page-full-visual-tests-win32.png
├── login-button-default-visual-tests-win32.png
├── login-button-hover-visual-tests-win32.png
├── login-form-empty-visual-tests-win32.png
├── login-form-username-filled-visual-tests-win32.png
├── login-form-both-filled-visual-tests-win32.png
├── login-form-username-focused-visual-tests-win32.png
├── login-form-password-focused-visual-tests-win32.png
├── login-form-error-state-visual-tests-win32.png
├── login-form-locked-user-error-visual-tests-win32.png
├── login-container-full-visual-tests-win32.png
├── login-page-desktop-1920x1080-visual-tests-win32.png
├── login-page-tablet-768x1024-visual-tests-win32.png
├── login-page-mobile-375x667-visual-tests-win32.png
├── button-sequence-1-default-visual-tests-win32.png
├── button-sequence-2-hover-visual-tests-win32.png
├── button-sequence-3-active-visual-tests-win32.png
├── button-sequence-4-after-click-visual-tests-win32.png
└── login-button-css-validation-visual-tests-win32.png
```

## 🔍 Typy testów wizualnych

### 1. **Full Page Screenshots**

```typescript
await expect(page).toHaveScreenshot("login-page-full.png");
```

### 2. **Element Screenshots**

```typescript
const loginButton = await loginPage.getLoginButton();
await expect(loginButton).toHaveScreenshot("login-button-default.png");
```

### 3. **State-based Screenshots**

```typescript
await loginPage.hoverLoginButton();
await expect(loginButton).toHaveScreenshot("login-button-hover.png");
```

### 4. **CSS Property Validation**

```typescript
await expect(loginButton).toHaveCSS("background-color", "rgb(61, 220, 145)");
await expect(loginButton).toHaveCSS("border-radius", "4px");
```

## ⚙️ Konfiguracja testów wizualnych

W `playwright.config.ts`:

```typescript
projects: [
  {
    name: "visual-tests",
    testMatch: "**/visual-*.spec.ts",
    use: {
      browserName: "chromium",
      viewport: { width: 1280, height: 720 },
      colorScheme: "light",
      screenshot: "only-on-failure",
    },
  },
];
```

## 🎯 Najlepsze praktyki

### 1. **Stabilność testów**

- Używaj `waitForLoadState('networkidle')` przed snapshotami
- Dodawaj `waitForTimeout()` dla animacji
- Wyłączaj animacje w konfiguracji

### 2. **Konsystentność**

- Ustaw stały viewport dla testów wizualnych
- Używaj tego samego theme (light/dark)
- Kontroluj fonty i renderowanie

### 3. **Organizacja snapshotów**

- Używaj opisowych nazw plików
- Grupuj podobne testy w jednym pliku
- Dokumentuj purpose każdego snapshotu

## 🚨 Rozwiązywanie problemów

### Snapshots się różnią

1. Sprawdź czy środowisko jest stabilne
2. Zaktualizuj snapshots: `--update-snapshots`
3. Sprawdź różnice w reporterze HTML

### Niepowodzenie testów CSS

1. Sprawdź czy strona się załadowała
2. Zweryfikuj selektory elementów
3. Sprawdź timing (może potrzeba więcej czasu)

### Różnice między systemami

- Snapshots są specyficzne dla systemu operacyjnego
- Na różnych OS będą różne pliki baseline
- Rozważ użycie Docker dla konsistentności

## 📊 Metryki i raportowanie

Visual tests generują:

- **HTML report** z porównaniami
- **Diff images** pokazujące różnice
- **Actual vs Expected** porównania
- **Threshold metrics** (% różnic)

Raporty dostępne po uruchomieniu testów w folderze `playwright-report/`.
