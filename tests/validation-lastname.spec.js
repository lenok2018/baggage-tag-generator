import { test, expect } from '@playwright/test';
import { fillValidForm } from './helpers.js';

// E. Last Name Validation (scenarios 19–21)
// NOTE: Scenario 19 is expected to expose a bug —
// the documented rule is "letters only" but the validator accepts alphanumeric.
test.describe('E. Last Name Validation', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await fillValidForm(page);
    });

    test('19. Last name with digits (e.g. Smith123) — should show error [BUG]', async ({ page }) => {
        await page.getByTestId('input-last-name').fill('Smith123');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-last-name')).toBeVisible();
    });

    test('20. Last name with 1 character (e.g. S) — should show error (min 2)', async ({ page }) => {
        await page.getByTestId('input-last-name').fill('S');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-last-name')).toBeVisible();
    });

    test('21. Last name with valid letters, 2+ characters (e.g. Smith) — should pass', async ({ page }) => {
        await page.getByTestId('input-last-name').fill('Smith');
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('error-last-name')).not.toBeVisible();
    });
});
