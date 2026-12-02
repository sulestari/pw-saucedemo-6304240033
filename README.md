
# Playwright SauceDemo Testing

Repository ini berisi proyek pengujian otomatis menggunakan Playwright pada website [SauceDemo](https://www.saucedemo.com/).

Pengujian mencakup fitur login, keranjang belanja, checkout, pengurutan produk, serta pengujian lintas browser menggunakan Chromium, Firefox, dan WebKit.

## Status Workflow

![Playwright Tests](https://github.com/sulestari/pw-saucedemo-6304240033/actions/workflows/playwright.yml/badge.svg)

## Persyaratan

- Node.js
- npm

## Cara Menjalankan Pengujian

1. Clone repository:

   ```bash
   git clone https://github.com/sulestari/pw-saucedemo-6304240033.git
   ```

2. Masuk ke folder proyek:

   ```bash
   cd pw-saucedemo-6304240033
   ```

3. Instal dependencies:

   ```bash
   npm ci
   ```

4. Instal browser Playwright:

   ```bash
   npx playwright install chromium firefox webkit
   ```

5. Jalankan seluruh pengujian:

   ```bash
   npx playwright test
   ```

## Menjalankan Pengujian Berdasarkan Browser

Chromium:

```bash
npx playwright test --project=chromium
```

Firefox:

```bash
npx playwright test --project=firefox
```

WebKit:

```bash
npx playwright test --project=webkit
```

## Membuka HTML Report

```bash
npx playwright show-report
```

## Struktur Folder

```text
pw-saucedemo-6304240033/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/
│   ├── 01-login-pertama.spec.js
│   ├── login.spec.js
│   ├── checkout.spec.js
│   ├── problem-user.spec.js
│   └── fixtures.js
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Teknologi

- JavaScript
- Node.js
- Playwright
- GitHub Actions
