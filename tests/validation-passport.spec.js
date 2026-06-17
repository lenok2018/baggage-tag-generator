import { test, expect } from '@playwright/test';
import { fillValidForm } from './helpers.js';

// F. Passport ID Validation (scenarios 22–24)
test.describe('F. Passport ID Validation', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await fillValidForm(page);
    });

    test('22. Passport ID with special characters (e.g. AB@123) — should show error', async ({ page }) => {
        await page.getByTestId('input-passport-id').fill('AB@123');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-passport-id')).toBeVisible();
    });

    test('23. Passport ID with 5 characters (e.g. AB123) — should show error (min 6)', async ({ page }) => {
        await page.getByTestId('input-passport-id').fill('AB123');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-passport-id')).toBeVisible();
    });

    test('24. Passport ID with 10 characters (e.g. AB12345678) — should show error (max 9)', async ({ page }) => {
        await page.getByTestId('input-passport-id').fill('AB12345678');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-passport-id')).toBeVisible();
    });
});
