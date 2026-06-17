# Defect Report 01

| Field | Details |
|---|---|
| **Defect ID** | DR-01 |
| **Title** | Last Name field accepts digits — validator does not enforce letters-only rule |
| **Reported By** | QA Automation |
| **Date Reported** | 2026-06-17 |
| **Application** | Baggage Tag Generator |
| **Version / Build** | 1.0 |
| **Environment** | Chrome (Chromium), localhost:5173 |
| **Severity** | High |
| **Priority** | High |
| **Status** | Open |
| **Assigned To** | — |

---

## Summary

The Last Name input field accepts values that contain digits (e.g. `Smith123`) and proceeds to generate a baggage tag without showing any error message. According to the requirements (Section 3 — Field Validation Rules), the Last Name field must accept **letters only (A–Z, a–z)** and reject any value that contains numeric characters.

---

## Preconditions

- The application is running at `http://localhost:5173`.
- All other form fields are filled with valid values:
  - First Name: `John`
  - Passport ID: `AB123456`
  - Flight Number: `PS1234`
  - Baggage Weight: `20`
  - Counter Number: `5`

---

## Steps to Reproduce

1. Navigate to `http://localhost:5173`.
2. Fill in the **First Name** field with `John`.
3. Fill in the **Last Name** field with `Smith123`.
4. Fill in the **Passport ID** field with `AB123456`.
5. Fill in the **Flight Number** field with `PS1234`.
6. Fill in the **Baggage Weight** field with `20`.
7. Fill in the **Counter Number** field with `5`.
8. Click the **"Generate Tag"** button.

---

## Expected Result

An error message is displayed inline below the Last Name field:

> *"Last Name must contain only letters and be at least 2 characters."*

No baggage tag is generated.

---

## Actual Result

No error message is displayed. The form passes validation and a baggage tag is generated in the right panel with the passenger name `SMITH123 / JOHN`.

---

## Attachments

- Screenshot: `test-results/validation-lastname-E-Last-...-chromium/test-failed-1.png`
