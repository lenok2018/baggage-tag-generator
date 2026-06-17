import { test, expect } from '@playwright/test';
import { fillValidForm } from './helpers.js';

// D. First Name Validation (scenarios 16–18)
test.describe('D. First Name Validation', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await fillValidForm(page);
    });

    test('16. First name with digits (e.g. John1) — should show error', async ({ page }) => {
        await page.getByTestId('input-first-name').fill('John1');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-first-name')).toBeVisible();
    });

    test('17. First name with 1 character (e.g. J) — should show error (min 2)', async ({ page }) => {
        await page.getByTestId('input-first-name').fill('J');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-first-name')).toBeVisible();
    });

    test('18. First name with valid letters, 2+ characters (e.g. John) — should pass', async ({ page }) => {
        await page.getByTestId('input-first-name').fill('John');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-first-name')).not.toBeVisible();
    });
});
