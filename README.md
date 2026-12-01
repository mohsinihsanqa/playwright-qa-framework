# playwright-qa-framework

A small end-to-end test framework built with **Playwright** and **TypeScript**, using the **Page Object Model**. It runs against [Sauce Demo](https://www.saucedemo.com), a public practice shop, so anyone can clone it and run it without any setup or accounts.

## What it covers

| Area | Checks |
| --- | --- |
| Login | valid login, locked-out user, wrong password, missing username, missing password |
| Inventory | cart badge updates, removing items, sort by price and by name |
| Cart | cart page lists exactly the items that were added |

20 test runs in total (10 tests across Chromium and Firefox).

## Project layout

```
pages/       page objects (LoginPage, InventoryPage, CartPage)
tests/       spec files, one per feature area
utils/       shared test data (public demo credentials)
.github/     GitHub Actions workflow
```

Page objects hold the locators and actions; specs hold only the assertions. Locators use the site's `data-test` attributes through `getByTestId`, configured once in `playwright.config.ts`.

## Run it

```bash
npm install
npx playwright install chromium firefox
npm test              # headless, all projects
npm run test:headed   # watch the browser
npm run report        # open the HTML report
npm run typecheck     # tsc --noEmit
```

Failed tests keep a screenshot and video, and a trace is recorded on the first retry. In CI the workflow type-checks, runs the suite on every push and pull request, and uploads the HTML report as an artifact.

## Notes

- The credentials in `utils/users.ts` are the public demo logins published on the Sauce Demo login page.
- This is a practice project written to show test structure and style. It is not based on any client's code.
