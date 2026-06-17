# Baggage Tag Generator — Copilot Instructions

## Project Overview

This is a **React + Vite** single-page application that simulates an airport baggage tag generator. Its primary purpose is a **QA automation training project** for students learning Playwright end-to-end testing. The source app is intentionally buggy — students discover 2 bugs by writing tests against the documented requirements.

- **Dev server**: `http://localhost:5173` (start with `npm run dev`)
- **Test runner**: Playwright (`npx playwright test`)
- **Language**: JavaScript (no TypeScript)
- **Test directory**: `tests/`

---

## Playwright Test Conventions

### Imports and structure

```js
import { test, expect } from '@playwright/test';
import { fillValidForm } from './helpers.js';
```

### Always navigate in `beforeEach`

Every test file must include `page.goto('/')` in `beforeEach`:

```js
test.beforeEach(async ({ page }) => {
    await page.goto('/');
});
```

For validation tests, also fill the form with valid data first, then override the field under test:

```js
test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await fillValidForm(page);
});
```

### Selectors — always use `getByTestId()`

Never use CSS selectors, XPath, or text selectors. Use `data-testid` attributes exclusively:

```js
// Correct
page.getByTestId('input-first-name')
page.getByTestId('generate-tag-button')

// Wrong — do not use
page.locator('input[name="firstName"]')
page.locator('.generate-btn')
```

### Test naming and grouping

- Group tests with `test.describe()`, prefixed with a letter and category name matching the README section labels.
- Number each test case to match the README scenario list.

```js
test.describe('D. First Name Validation', () => {
    test('16. First name with digits (e.g. John1) — should show error', async ({ page }) => { ... });
    test('17. First name with 1 character (e.g. J) — should show error (min 2)', async ({ page }) => { ... });
    test('18. First name with valid letters, 2+ characters (e.g. John) — should pass', async ({ page }) => { ... });
});
```

### Test independence

Each test must be fully self-contained. Do not share state between tests. Use `fillValidForm` from `helpers.js` rather than duplicating field-filling logic.

### File naming

Name test files by feature:

| File | Scenarios |
|------|-----------|
| `form-display.spec.js` | A. Form Display & Initial State (1–4) |
| `tag-generation.spec.js` | B. Successful Tag Generation (5–9) |
| `validation-required.spec.js` | C. Required Field Validation (10–15) |
| `validation-firstname.spec.js` | D. First Name Validation (16–18) |
| `validation-lastname.spec.js` | E. Last Name Validation (19–21) |
| `validation-passport.spec.js` | F. Passport ID Validation (22–24) |
| `validation-flight.spec.js` | G. Flight Number Validation (25–27) |
| `validation-weight.spec.js` | H. Baggage Weight Validation (28–30) |
| `print.spec.js` | I. Print Functionality (31) |

---

## `data-testid` Reference

| `data-testid` | Element |
|---|---|
| `baggage-form` | The `<form>` element |
| `input-first-name` | First Name input |
| `input-last-name` | Last Name input |
| `input-passport-id` | Passport ID input |
| `input-flight-number` | Flight Number input |
| `input-baggage-weight` | Baggage Weight input |
| `input-counter-number` | Counter Number input |
| `error-first-name` | Error message for First Name |
| `error-last-name` | Error message for Last Name |
| `error-passport-id` | Error message for Passport ID |
| `error-flight-number` | Error message for Flight Number |
| `error-baggage-weight` | Error message for Baggage Weight |
| `error-counter-number` | Error message for Counter Number |
| `generate-tag-button` | "Generate Tag" submit button |
| `tag-preview` | Right panel container |
| `tag-passenger-name` | Passenger name on the tag |
| `tag-flight-number` | Flight number on the tag |
| `tag-number` | Unique tag number on the tag |
| `tag-barcode` | Barcode visual element |
| `print-tag-button` | "Print Tag" button (appears after generation) |

---

## Field Validation Rules (Documented Requirements)

| Field | Rules |
|---|---|
| First Name | Required. Letters only (A–Z, a–z). Minimum 2 characters. |
| Last Name | Required. Letters only (A–Z, a–z). Minimum 2 characters. |
| Passport ID | Required. Alphanumeric (letters and digits). 6–9 characters. |
| Flight Number | Required. Format: 2 uppercase letters + 3–4 digits (e.g. `PS1234`, `LH802`). |
| Baggage Weight | Required. Positive number, up to 2 decimal places. Maximum 50 kg. |
| Counter Number | Required. Any non-empty value. |

---

## Known Bugs (Intentional — for Student Discovery)

The app contains 2 deliberate defects that students should detect through tests:

1. **Last Name validator** (`validateLastName`) uses `/^[a-zA-Z0-9]{2,}$/` — it accepts digits. The documented rule is letters-only. Test 19 (`Smith123` should show an error) will fail.

2. **Baggage Weight validator** (`validateBaggageWeight`) uses `/^-?\d+(\.\d{1,2})?$/` — it accepts negative numbers. The documented rule is positive numbers only. Test 30 (`-5` should show an error) will fail.

When writing or reviewing tests, mark tests that expose these bugs with `[BUG]` in the test name:

```js
test('19. Last name with digits (e.g. Smith123) — should show error [BUG]', async ({ page }) => { ... });
test('30. Negative weight -5 — should show error [BUG]', async ({ page }) => { ... });
```

Do **not** modify `src/utils/validation.js` to fix these bugs — they are intentional teaching artifacts.

---

## Generated Tag Details

- **Tag number format**: `TAG-YYYYMMDD-XXXXX` (8-digit date + 5-digit random number)
  - Regex to assert: `/TAG-\d{8}-\d{5}/`
- **Passenger name format**: `LASTNAME / FIRSTNAME` (both uppercase, space-slash-space separator)
  - Example: `SMITH / JOHN`
- **Barcode**: SVG-based visual element, assert with `toBeVisible()`

---

## `fillValidForm` Helper

Located in `tests/helpers.js`. Fills all 6 fields with valid test data:

| Field | Value |
|---|---|
| First Name | `John` |
| Last Name | `Smith` |
| Passport ID | `AB123456` |
| Flight Number | `PS1234` |
| Baggage Weight | `20` |
| Counter Number | `5` |

Always import and use this helper rather than repeating fill calls in individual tests.

---

## Source Code Structure

```
src/
  components/
    BaggageForm.jsx     # Form with validation trigger on submit
    TagPreview.jsx      # Right panel — shows placeholder or generated tag
    Barcode.jsx         # SVG barcode visual
  utils/
    validation.js       # Per-field and validateAll() validators
    tagGenerator.js     # generateTagNumber() — TAG-YYYYMMDD-XXXXX
```

Validation runs client-side on form submit (`noValidate` on the `<form>` suppresses browser validation). Error messages appear only after the "Generate Tag" button is clicked.
