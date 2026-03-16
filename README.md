# Baggage Tag Generator

A single-page React web application that simulates an airport baggage tag generator for the check-in counter. Designed as a training project for QA automation students learning Playwright end-to-end testing.

---

## How to Run

```bash
npm install
npm run dev
```

The application will start on **http://localhost:5173** (Vite default).

To create a production build:

```bash
npm run build
npm run preview
```

---

## Application Features

- **Baggage Information Form** with 6 input fields and client-side validation
- **Baggage Tag Generation** with a unique tag number and a visual barcode
- **Print functionality** to print the generated tag
- All interactive elements have `data-testid` attributes for test automation
- Responsive layout — panels stack vertically on small screens

---

## Field Validation Rules

| Field              | Rules                                                                      |
|--------------------|---------------------------------------------------------------------------|
| First Name         | Required. Letters only (A–Z, a–z). Minimum 2 characters.                |
| Last Name          | Required. Letters only (A–Z, a–z). Minimum 2 characters.                |
| Passport ID        | Required. Alphanumeric (letters and digits). 6–9 characters.            |
| Flight Number      | Required. Format: 2 uppercase letters + 3–4 digits (e.g. `PS1234`, `LH802`). |
| Baggage Weight (kg)| Required. Positive number, up to 2 decimal places. Maximum 50 kg.       |
| Counter Number     | Required. Any non-empty value.                                           |

---

## Data-TestID Reference

| `data-testid`            | Element Description                              |
|--------------------------|--------------------------------------------------|
| `baggage-form`           | The form element                                 |
| `input-first-name`       | First Name input field                           |
| `input-last-name`        | Last Name input field                            |
| `input-passport-id`      | Passport ID input field                          |
| `input-flight-number`    | Flight Number input field                        |
| `input-baggage-weight`   | Baggage Weight input field                       |
| `input-counter-number`   | Counter Number input field                       |
| `error-first-name`       | Error message for First Name                     |
| `error-last-name`        | Error message for Last Name                      |
| `error-passport-id`      | Error message for Passport ID                    |
| `error-flight-number`    | Error message for Flight Number                  |
| `error-baggage-weight`   | Error message for Baggage Weight                 |
| `error-counter-number`   | Error message for Counter Number                 |
| `generate-tag-button`    | "Generate Tag" submit button                     |
| `tag-preview`            | Tag preview container / right panel              |
| `tag-passenger-name`     | Passenger name on the generated tag              |
| `tag-flight-number`      | Flight number on the generated tag               |
| `tag-number`             | Unique tag number on the generated tag           |
| `tag-barcode`            | Barcode visual element on the generated tag      |
| `print-tag-button`       | "Print Tag" button (visible after tag generation)|

---

## Student Assignment: Playwright Test Automation

### Setup Instructions

1. Make sure the application is running (`npm run dev`).

2. In the project root, initialize Playwright:

   ```bash
   npm init playwright@latest
   ```

3. Recommended configuration during setup:
   - **Language**: JavaScript
   - **Tests folder**: `tests/`
   - **GitHub Actions workflow**: No
   - **Install Playwright browsers**: Yes

4. Run your tests with:

   ```bash
   npx playwright test
   ```

   Or run in headed mode to see the browser:

   ```bash
   npx playwright test --headed
   ```

---

### Test Scenarios to Cover

Below are **31 test scenarios** organized by category. Write tests for each one using `data-testid` selectors.

#### A. Form Display & Initial State (4 scenarios)

1. All form fields are visible and empty on page load.
2. "Generate Tag" button is visible and enabled.
3. Right panel shows the placeholder message initially.
4. Page has the correct title ("Baggage Tag Generator").

#### B. Successful Tag Generation (5 scenarios)

5. Generate tag with all valid data — tag appears in the right panel.
6. Passenger name on the tag is displayed as `LASTNAME / FIRSTNAME` in uppercase.
7. Flight number on the tag matches the entered value.
8. Tag number format matches `TAG-YYYYMMDD-XXXXX`.
9. Barcode is visible on the generated tag.

#### C. Required Field Validation (6 scenarios)

10. Submit empty form — all 6 error messages appear.
11. Fill only first name, submit — 5 error messages appear.
12. Leave only first name empty — error shown for first name only.
13. Leave only last name empty — error shown for last name only.
14. Leave only passport ID empty — error shown for passport ID only.
15. Leave only flight number empty — error shown for flight number only.

#### D. First Name Validation (3 scenarios)

16. First name with digits (e.g. `John1`) — should show error.
17. First name with 1 character (e.g. `J`) — should show error (min 2).
18. First name with valid letters, 2+ characters (e.g. `John`) — should pass.

#### E. Last Name Validation (3 scenarios)

19. Last name with digits (e.g. `Smith123`) — should show error.
20. Last name with 1 character (e.g. `S`) — should show error (min 2).
21. Last name with valid letters, 2+ characters (e.g. `Smith`) — should pass.

#### F. Passport ID Validation (3 scenarios)

22. Passport ID with special characters (e.g. `AB@123`) — should show error.
23. Passport ID with 5 characters (e.g. `AB123`) — should show error (min 6).
24. Passport ID with 10 characters (e.g. `AB12345678`) — should show error (max 9).

#### G. Flight Number Validation (3 scenarios)

25. Flight number `1234AB` (wrong format) — should show error.
26. Flight number `PS12` (too few digits) — should show error.
27. Flight number `PS1234` (valid format) — should pass.

#### H. Baggage Weight Validation (3 scenarios)

28. Weight with letters (e.g. `abc`) — should show error.
29. Weight of `51` — should show error (exceeds max 50 kg).
30. Negative weight `-5` — should show error.

#### I. Print Functionality (1 scenario)

31. "Print Tag" button appears after tag generation.

---

### Guidelines for Writing Tests

- Use `data-testid` selectors:
  ```js
  page.getByTestId('input-first-name')
  ```
- Group related tests using `test.describe()`.
- Use `test.beforeEach()` to navigate to the app before each test.
- Tests should be independent — each test must not rely on another test's state.
- Name test files by feature, for example:
  - `form-display.spec.js`
  - `validation-firstname.spec.js`
  - `validation-lastname.spec.js`
  - `validation-passport.spec.js`
  - `validation-flight.spec.js`
  - `validation-weight.spec.js`
  - `tag-generation.spec.js`
  - `print.spec.js`

---

### Expected Outcome

- Students should discover **2 bugs** through their tests — tests that should pass according to the documented validation rules above but will fail against the actual application.
- Students should file bug reports for the defects found, including:
  - Steps to reproduce
  - Expected result
  - Actual result
  - Severity assessment
