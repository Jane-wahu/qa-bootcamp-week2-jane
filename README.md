# QA Bootcamp Week 2 – Capstone

This repository contains my Week 2 QA bootcamp exercises and automated tests covering:

- TypeScript
- Playwright UI testing
- API testing
- Page Object Model (POM)
- Test debugging and flakiness
- Toolshop REST API

## Prerequisites

- [Node.js](https://nodejs.org/) (current LTS version)
- [Git](https://git-scm.com/)
- [VS Code](https://code.visualstudio.com/)

## Setup

1. Clone the repository:

   ```bash
   git clone -b week2-capstone https://github.com/Jane-wahu/qa-bootcamp-week2-jane.git
   cd qa-bootcamp-week2-jane
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Install Chromium:

   ```bash
   npx playwright install chromium
   ```

4. Create the environment file.

   Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

   Mac/Linux:

   ```bash
   cp .env.example .env
   ```

5. Verify API connectivity:

   ```bash
   npm run check
   ```

   Expected result: HTTP 200 and PASS.

**Warning:** Never commit `.env` because it may contain sensitive configuration information.

## Project Structure

| Folder | Purpose |
|---|---|
| `tests/` | Automated UI and API tests |
| `tests/week2capstone/` | Capstone test cases |
| `tests/drill/` | Flakiness exercise |
| `pages/` | Page Object Model classes |
| `scripts/` | Setup and connectivity checks |
| `src/` | TypeScript exercises |
| `features/` | Gherkin feature files |

## Day 6: TypeScript Exercises

- `src/ts-basics/`: TypeScript exercises covering tuples, functions, objects, type aliases, union types and optional chaining.
- `src/profile-validator.ts`: Validates user notification settings and handles missing optional properties.

Run the profile validator:

```bash
npx tsx src/profile-validator.ts
```

## Existing Test Suite

| File | Coverage |
|---|---|
| `toolshop.spec.ts` | Home page title, pliers search and invalid login |
| `search-page.spec.ts` | Pliers search using the Page Object Model |
| `api-products.spec.ts` | Product API response validation |
| `api-cart.spec.ts` | Cart creation, product verification, cleanup and unknown cart |

The two search tests demonstrate direct Playwright testing and the Page Object Model approach.

## Week 2 Capstone

### C1 – Search by Name (UI)

File: `tests/week2capstone/c1-search-by-name.spec.ts`

- Searches for "pliers".
- Verifies that at least one product is displayed.
- Verifies that every returned product name contains "pliers".
- Avoids hard-coded product counts.

### C4 – Add to Cart (API)

File: `tests/week2capstone/c4-add-to-cart.spec.ts`

- Retrieves a fresh product ID.
- Creates a cart and verifies HTTP 201.
- Adds a product and verifies HTTP 200.
- Reads the cart and verifies the product ID and quantity.
- Uses try/finally to delete the cart.
- Uses a soft assertion to verify that cleanup returns HTTP 204.

### C5 – Unknown Cart (Extra Check)

Verifies that requesting a non-existent cart returns HTTP 404.

This check is included in the C4 test file.

### Running the Capstone Tests

```bash
npx playwright test tests/week2capstone --reporter=list --workers=1
```

Expected result: 3 tests passed when Toolshop is available.

## Flakiness Drill

Location: `tests/drill/`

- `index.html`: Displays "Saved" after a random delay of 0–1 second.
- `drill.spec.ts`: Uses a web-first assertion to wait for the message.

| Version | Passed | Failed |
|---|---:|---:|
| Fixed 500 ms wait | 12 | 8 |
| Web-first assertion | 20 | 0 |

Run the drill 20 times:

```bash
npx playwright test tests/drill --repeat-each=20
```

## Intentional Failure and Debugging

I deliberately changed the C1 search assertion from `/pliers/i` to `/hammer/i`.

Playwright Trace Viewer showed:

- Expected count: 0
- Received count: 4
- Root cause: Incorrect test assertion

After restoring `/pliers/i`, the test passed in 7.8 seconds.

This exercise demonstrated how to identify and resolve a test failure using trace evidence.

## Running All Tests

```bash
npm test
```

All tests are expected to pass when the application and API are available.

## Not Included

The optional Cucumber scenario was not automated. `features/cart.feature` contains Given/When/Then scenarios but is not connected to step definitions.