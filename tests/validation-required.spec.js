import { test, expect } from '@playwright/test';
import { fillValidForm } from './helpers.js';

// C. Required Field Validation (scenarios 10–15)
test.describe('C. Required Field Validation', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('10. Submit empty form — all 6 error messages appear', async ({ page }) => {
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-first-name')).toBeVisible();
        await expect(page.getByTestId('error-last-name')).toBeVisible();
        await expect(page.getByTestId('error-passport-id')).toBeVisible();
        await expect(page.getByTestId('error-flight-number')).toBeVisible();
        await expect(page.getByTestId('error-baggage-weight')).toBeVisible();
        await expect(page.getByTestId('error-counter-number')).toBeVisible();
    });

    test('11. Fill only first name, submit — 5 error messages appear', async ({ page }) => {
        await page.getByTestId('input-first-name').fill('John');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-first-name')).not.toBeVisible();
        await expect(page.getByTestId('error-last-name')).toBeVisible();
        await expect(page.getByTestId('error-passport-id')).toBeVisible();
        await expect(page.getByTestId('error-flight-number')).toBeVisible();
        await expect(page.getByTestId('error-baggage-weight')).toBeVisible();
        await expect(page.getByTestId('error-counter-number')).toBeVisible();
    });

    test('12. Leave only first name empty — error shown for first name only', async ({ page }) => {
        await fillValidForm(page);
        await page.getByTestId('input-first-name').fill('');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-first-name')).toBeVisible();
        await expect(page.getByTestId('error-last-name')).not.toBeVisible();
        await expect(page.getByTestId('error-passport-id')).not.toBeVisible();
        await expect(page.getByTestId('error-flight-number')).not.toBeVisible();
        await expect(page.getByTestId('error-baggage-weight')).not.toBeVisible();
        await expect(page.getByTestId('error-counter-number')).not.toBeVisible();
    });

    test('13. Leave only last name empty — error shown for last name only', async ({ page }) => {
        await fillValidForm(page);
        await page.getByTestId('input-last-name').fill('');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-first-name')).not.toBeVisible();
        await expect(page.getByTestId('error-last-name')).toBeVisible();
        await expect(page.getByTestId('error-passport-id')).not.toBeVisible();
        await expect(page.getByTestId('error-flight-number')).not.toBeVisible();
        await expect(page.getByTestId('error-baggage-weight')).not.toBeVisible();
        await expect(page.getByTestId('error-counter-number')).not.toBeVisible();
    });

    test('14. Leave only passport ID empty — error shown for passport ID only', async ({ page }) => {
        await fillValidForm(page);
        await page.getByTestId('input-passport-id').fill('');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-first-name')).not.toBeVisible();
        await expect(page.getByTestId('error-last-name')).not.toBeVisible();
        await expect(page.getByTestId('error-passport-id')).toBeVisible();
        await expect(page.getByTestId('error-flight-number')).not.toBeVisible();
        await expect(page.getByTestId('error-baggage-weight')).not.toBeVisible();
        await expect(page.getByTestId('error-counter-number')).not.toBeVisible();
    });

    test('15. Leave only flight number empty — error shown for flight number only', async ({ page }) => {
        await fillValidForm(page);
        await page.getByTestId('input-flight-number').fill('');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-first-name')).not.toBeVisible();
        await expect(page.getByTestId('error-last-name')).not.toBeVisible();
        await expect(page.getByTestId('error-passport-id')).not.toBeVisible();
        await expect(page.getByTestId('error-flight-number')).toBeVisible();
        await expect(page.getByTestId('error-baggage-weight')).not.toBeVisible();
        await expect(page.getByTestId('error-counter-number')).not.toBeVisible();
    });
});
