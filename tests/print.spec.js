import { test, expect } from '@playwright/test';
import { fillValidForm } from './helpers.js';

// I. Print Functionality (scenario 31)
test.describe('I. Print Functionality', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('31. "Print Tag" button appears after tag generation', async ({ page }) => {
        await expect(page.getByTestId('print-tag-button')).not.toBeVisible();
        await fillValidForm(page);
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('print-tag-button')).toBeVisible();
    });
});
