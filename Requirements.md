# Requirements Document — Baggage Tag Generator

**Document version:** 1.0  
**Date:** 2026-06-17  
**Status:** Baseline

---

## 1. Project Overview

### 1.1 Description

The **Baggage Tag Generator** is a client-side, single-page web application that simulates the baggage tag issuance process at an airport check-in counter. A check-in agent enters passenger and flight details into a form; upon successful validation the application generates a unique baggage tag with a visual barcode and offers a print option.

### 1.2 Purpose

The application serves as a **QA automation training tool** for students learning Playwright end-to-end testing. It provides a realistic, self-contained target application with well-defined validation rules and intentional defects for students to discover through test writing.

### 1.3 Technology Stack

| Item | Detail |
|---|---|
| Framework | React (Vite) |
| Language | JavaScript |
| Dev server URL | `http://localhost:5173` |
| Rendering | Client-side only — no backend |
| Start command | `npm run dev` |

### 1.4 UI Layout

The application consists of a **two-panel layout**:

- **Left panel** — Baggage Information Form with 6 input fields, inline validation messages, and a "Generate Tag" submit button.
- **Right panel** — Tag Preview area that shows a placeholder message on load and displays the generated baggage tag after successful form submission.

On small screens the panels stack vertically.

---

## 2. Functional Requirements

### FR-1 — Form Display and Initial State

The application must render the Baggage Information Form on page load with:

- All 6 input fields visible and empty.
- The "Generate Tag" button visible and enabled.
- The right panel showing a placeholder message (no tag content).
- The page title set to **"Baggage Tag Generator"**.

### FR-2 — Input Fields

The form must contain exactly the following 6 fields, all marked as required:

| # | Field Label | `data-testid` |
|---|---|---|
| 1 | First Name | `input-first-name` |
| 2 | Last Name | `input-last-name` |
| 3 | Passport ID | `input-passport-id` |
| 4 | Flight Number | `input-flight-number` |
| 5 | Baggage Weight (kg) | `input-baggage-weight` |
| 6 | Counter Number | `input-counter-number` |

### FR-3 — Client-Side Validation

Validation must run client-side on form submit. Browser-native validation must be suppressed (`noValidate` attribute on the `<form>` element). Each field must be validated independently according to the rules in **Section 4**.

### FR-4 — Error Message Behavior

- Error messages must appear **only after the "Generate Tag" button is clicked** — not on field blur or keystroke.
- Each error message must be displayed **inline**, immediately below its associated input field.
- If multiple fields fail validation simultaneously, **all** corresponding error messages must be shown at once.
- Error messages must disappear or update on the next submit attempt.

| Field | Error `data-testid` |
|---|---|
| First Name | `error-first-name` |
| Last Name | `error-last-name` |
| Passport ID | `error-passport-id` |
| Flight Number | `error-flight-number` |
| Baggage Weight | `error-baggage-weight` |
| Counter Number | `error-counter-number` |

### FR-5 — Successful Tag Generation

When all 6 fields pass validation, the application must:

1. Generate a unique tag number (see FR-7).
2. Format the passenger name (see FR-8).
3. Display the generated tag in the right panel (tag preview).
4. Display the "Print Tag" button.

The form fields must retain their values after generation.

### FR-6 — Tag Preview Panel

The tag preview panel (`data-testid="tag-preview"`) must display:

| Data point | `data-testid` | Content |
|---|---|---|
| Passenger name | `tag-passenger-name` | Formatted as `LASTNAME / FIRSTNAME` |
| Flight number | `tag-flight-number` | As entered by the agent |
| Tag number | `tag-number` | Generated unique identifier |
| Barcode | `tag-barcode` | SVG-based visual barcode element |

### FR-7 — Tag Number Format

The tag number must be generated as:

```
TAG-YYYYMMDD-XXXXX
```

- `YYYYMMDD` — the current date at the time of generation (8 digits).
- `XXXXX` — a 5-digit random number in the range 10000–99999.

**Example:** `TAG-20260617-47382`  
**Validation regex:** `/TAG-\d{8}-\d{5}/`

### FR-8 — Passenger Name Format

The passenger name displayed on the tag must:

- Be derived from the **Last Name** and **First Name** fields.
- Be formatted as `LASTNAME / FIRSTNAME`.
- Both parts must be converted to **uppercase**.
- The separator must be a space, a forward slash, and a space: ` / `.

**Example:** entering `John` / `Smith` must display `SMITH / JOHN`.

### FR-9 — Barcode Display

A visual barcode element (`data-testid="tag-barcode"`) must be visible on the generated tag. The barcode is an SVG-based graphical element.

### FR-10 — Print Functionality

- The "Print Tag" button (`data-testid="print-tag-button"`) must **not** be visible before tag generation.
- After a tag is successfully generated, the "Print Tag" button must become visible.
- Clicking "Print Tag" must trigger the browser's native print dialog.

---

## 3. Field Validation Rules

| Field | Required | Allowed Values | Length / Range | Error Message |
|---|---|---|---|---|
| First Name | Yes | Letters only (A–Z, a–z) | Minimum 2 characters | "First Name must contain only letters and be at least 2 characters." |
| Last Name | Yes | Letters only (A–Z, a–z) | Minimum 2 characters | "Last Name must contain only letters and be at least 2 characters." |
| Passport ID | Yes | Alphanumeric (A–Z, a–z, 0–9) | 6–9 characters | "Passport ID must be alphanumeric and 6–9 characters long." |
| Flight Number | Yes | 2 uppercase letters + 3–4 digits (e.g. `PS1234`, `LH802`) | 5–6 characters total | "Flight Number must be 2 uppercase letters followed by 3–4 digits (e.g. PS1234)." |
| Baggage Weight | Yes | Positive number, up to 2 decimal places | 0.01–50.00 kg | "Baggage Weight must be a valid number (up to 2 decimal places)." / "Baggage Weight must not exceed 50 kg." |
| Counter Number | Yes | Any non-empty value | — | "Counter Number is required." |


