import { test, expect } from '@playwright/test';
import { fillValidForm } from './helpers.js';

// G. Flight Number Validation (scenarios 25–27)
test.describe('G. Flight Number Validation', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await fillValidForm(page);
    });

    test('25. Flight number 1234AB (wrong format) — should show error', async ({ page }) => {
        await page.getByTestId('input-flight-number').fill('1234AB');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-flight-number')).toBeVisible();
    });

    test('26. Flight number PS12 (too few digits) — should show error', async ({ page }) => {
        await page.getByTestId('input-flight-number').fill('PS12');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-flight-number')).toBeVisible();
    });

    test('27. Flight number PS1234 (valid format) — should pass', async ({ page }) => {
        await page.getByTestId('input-flight-number').fill('PS1234');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-flight-number')).not.toBeVisible();
    });
});

// G2. Flight Number — Additional Acceptance Criteria
test.describe('G2. Flight Number — Format Variants', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await fillValidForm(page);
    });

    test('Flight number LH802 (2 letters + 3 digits) — should pass', async ({ page }) => {
        // arrange
        await page.getByTestId('input-flight-number').fill('LH802');

        // act
        await page.getByTestId('generate-tag-button').click();

        // assert
        await expect(page.getByTestId('error-flight-number')).not.toBeVisible();
    });

    test('Flight number ps1234 (lowercase letters) — should show error', async ({ page }) => {
        // arrange
        await page.getByTestId('input-flight-number').fill('ps1234');

        // act
        await page.getByTestId('generate-tag-button').click();

        // assert
        await expect(page.getByTestId('error-flight-number')).toBeVisible();
    });
});
