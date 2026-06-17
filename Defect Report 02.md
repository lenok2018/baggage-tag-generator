# Defect Report 02

| Field | Details |
|---|---|
| **Defect ID** | DR-02 |
| **Title** | Baggage Weight field accepts negative values — validator does not enforce positive-number rule |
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

The Baggage Weight input field accepts negative numeric values (e.g. `-5`) and proceeds to generate a baggage tag without showing any error message. According to the requirements (Section 3 — Field Validation Rules), the Baggage Weight field must accept only **positive numbers** in the range 0.01–50.00 kg. Negative values must be rejected.

---

## Preconditions

- The application is running at `http://localhost:5173`.
- All other form fields are filled with valid values:
  - First Name: `John`
  - Last Name: `Smith`
  - Passport ID: `AB123456`
  - Flight Number: `PS1234`
  - Counter Number: `5`

---

## Steps to Reproduce

1. Navigate to `http://localhost:5173`.
2. Fill in the **First Name** field with `John`.
3. Fill in the **Last Name** field with `Smith`.
4. Fill in the **Passport ID** field with `AB123456`.
5. Fill in the **Flight Number** field with `PS1234`.
6. Fill in the **Baggage Weight** field with `-5`.
7. Fill in the **Counter Number** field with `5`.
8. Click the **"Generate Tag"** button.

---

## Expected Result

An error message is displayed inline below the Baggage Weight field:

> *"Baggage Weight must be a valid number (up to 2 decimal places)."*

No baggage tag is generated.

---

## Actual Result

No error message is displayed. The form passes validation and a baggage tag is generated in the right panel, effectively registering a physically impossible negative baggage weight of -5 kg.

---

## Attachments

- Screenshot: `test-results/validation-weight-H-Baggag-...-chromium/test-failed-1.png`
