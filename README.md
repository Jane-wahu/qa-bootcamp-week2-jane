# QA Bootcamp Week 2 Starter

This repository contains practical exercises and automated tests developed during Week 2 of the QA bootcamp. It covers:

- TypeScript
- Playwright (UI testing)
- Postman (API testing)
- The Toolshop REST API

This repository contains seven automated UI and API tests using Playwright.

## Prerequisites

Install these before you start:

- [Node.js](https://nodejs.org/) (the current LTS version)
- [Git](https://git-scm.com/)
- [VS Code](https://code.visualstudio.com/)

## Setup

Run these steps in order from a terminal.

1. Clone the repo and open the folder:

   ```bash
   git clone -b week2-day9 https://github.com/Jane-wahu/qa-bootcamp-week2-jane.git
   cd qa-bootcamp-week2-jane
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Install the Chromium browser for Playwright:

   ```bash
   npx playwright install chromium
   ```

4. Copy `.env.example` to `.env`:

   Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

   Mac/Linux:

   ```bash
   cp .env.example .env
   ```

   `.env` contains the Toolshop website URL (`TOOLSHOP_URL`) and the Toolshop API URL (`TOOLSHOP_API_URL`). Only change them if your trainer gives you different URLs.

5. Check that your setup works:

   ```bash
   npm run check
   ```

   This sends a GET request to the Toolshop API's `/products` endpoint (no login needed). If everything is set up correctly, it prints your Node version, the HTTP status (200), the number of products, and a last line that says `PASS`.

> **Warning:** Never commit `.env`. It is where your own settings and, later in the course, your secrets (keys, tokens, passwords) live. It is listed in `.gitignore` so Git ignores it. Do not remove it from there.

## Folders

| Folder | What it is for |
|---|---|
| `tests/` | Automated Playwright UI and API tests. |
| `scripts/` | Helper scripts. `check.ts` checks your setup and is run by `npm run check`. |
| `pages/` | Page Object Model classes with reusable locators and actions. |

## Scripts

- `npm run check`: checks your `.env` and that you can reach the Toolshop API.
- `npm test`: runs the Playwright tests in `tests/`.

## Day 6: TypeScript basics and profile validator

- `src/ts-basics/`: one file per TypeScript topic from the tutorial (first program, tuples, functions, objects, type aliases, union types, optional chaining). Run any of them with `npx tsx src/ts-basics/<file>.ts`.
- `src/profile-validator.ts`: a `UserProfile` type with an optional `settings` object, three test users and an `isNotified` function that returns `false` when settings or notifications are missing, without crashing. Run it with `npx tsx src/profile-validator.ts`.

## Running the test suite (3 steps)

1. Install: `npm install`, then `npx playwright install chromium`.
2. Copy `.env.example` to `.env` (Windows PowerShell: `Copy-Item .env.example .env`, Mac/Linux: `cp .env.example .env`).
3. Run all the tests: `npm test`.

Expected: 7 tests pass when the application and API are working as expected.

### What's in the suite

- `tests/toolshop.spec.ts`: 3 UI tests (home page title, pliers search, invalid login).
- `tests/search-page.spec.ts`: the Page Object Model version of the pliers search test in `toolshop.spec.ts`, using `pages/SearchPage.ts`.
- `tests/api-products.spec.ts`: GET /products checks HTTP status 200, verifies that the product list is a non-empty array, and confirms that the first product has a name property. The test does not depend on a fixed product count.
- `tests/api-cart.spec.ts`: creates a cart, adds a product and reads it back, and checks that an unknown cart gives 404. The `afterEach` cleanup verifies that the DELETE request returns HTTP 200 or 204. A `finally` block resets the cart ID even if cleanup fails.

### Why there are two search tests

The pliers search scenario appears in both `toolshop.spec.ts` and `search-page.spec.ts`.

The first test uses direct Playwright locators and actions, while the second uses the Page Object Model (POM) approach.

Both tests are retained for learning purposes to demonstrate and compare the two approaches.

Both search tests verify that at least one product is returned and that every returned product name contains "pliers". They use `expect.poll()` to retry the assertion while search results update, rather than relying on a hard-coded product count.

### Not included

I did not write the optional Cucumber scenario. `features/cart.feature` is written in Given/When/Then but is not connected to step definitions.