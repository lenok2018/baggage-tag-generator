import { test, expect } from '@playwright/test';

// A. Form Display & Initial State (scenarios 1–4)
test.describe('A. Form Display & Initial State', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('1. All form fields are visible and empty on page load', async ({ page }) => {
        await expect(page.getByTestId('input-first-name')).toBeVisible();
        await expect(page.getByTestId('input-last-name')).toBeVisible();
        await expect(page.getByTestId('input-passport-id')).toBeVisible();
        await expect(page.getByTestId('input-flight-number')).toBeVisible();
        await expect(page.getByTestId('input-baggage-weight')).toBeVisible();
        await expect(page.getByTestId('input-counter-number')).toBeVisible();

        await expect(page.getByTestId('input-first-name')).toHaveValue('');
        await expect(page.getByTestId('input-last-name')).toHaveValue('');
        await expect(page.getByTestId('input-passport-id')).toHaveValue('');
        await expect(page.getByTestId('input-flight-number')).toHaveValue('');
        await expect(page.getByTestId('input-baggage-weight')).toHaveValue('');
        await expect(page.getByTestId('input-counter-number')).toHaveValue('');
    });

    test('2. "Generate Tag" button is visible and enabled', async ({ page }) => {
        const button = page.getByTestId('generate-tag-button');
        await expect(button).toBeVisible();
        await expect(button).toBeEnabled();
    });

    test('3. Right panel shows the placeholder message initially', async ({ page }) => {
        const preview = page.getByTestId('tag-preview');
        await expect(preview).toBeVisible();
        await expect(page.getByTestId('tag-number')).not.toBeVisible();
        await expect(page.getByTestId('print-tag-button')).not.toBeVisible();
    });

    test('4. Page has the correct title', async ({ page }) => {
        await expect(page).toHaveTitle('Baggage Tag Generator');
    });
});
