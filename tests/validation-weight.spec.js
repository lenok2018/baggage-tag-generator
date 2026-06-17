import { test, expect } from '@playwright/test';
import { fillValidForm } from './helpers.js';

// H. Baggage Weight Validation (scenarios 28–30)
// NOTE: Scenario 30 is expected to expose a bug —
// the documented rule is "positive number" but the validator accepts negative values.
test.describe('H. Baggage Weight Validation', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await fillValidForm(page);
    });

    test('28. Weight with letters (e.g. abc) — should show error', async ({ page }) => {
        await page.getByTestId('input-baggage-weight').fill('abc');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-baggage-weight')).toBeVisible();
    });

    test('29. Weight of 51 — should show error (exceeds max 50 kg)', async ({ page }) => {
        await page.getByTestId('input-baggage-weight').fill('51');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-baggage-weight')).toBeVisible();
    });

    test('30. Negative weight -5 — should show error [BUG]', async ({ page }) => {
        await page.getByTestId('input-baggage-weight').fill('-5');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-baggage-weight')).toBeVisible();
    });
});
