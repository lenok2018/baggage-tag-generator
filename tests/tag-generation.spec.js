import { test, expect } from '@playwright/test';
import { fillValidForm } from './helpers.js';

// B. Successful Tag Generation (scenarios 5–9)
test.describe('B. Successful Tag Generation', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('5. Generate tag with all valid data — tag appears in the right panel', async ({ page }) => {
        await fillValidForm(page);
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('tag-number')).toBeVisible();
    });

    test('6. Passenger name is displayed as LASTNAME / FIRSTNAME in uppercase', async ({ page }) => {
        await fillValidForm(page);
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('tag-passenger-name')).toHaveText('SMITH / JOHN');
    });

    test('7. Flight number on the tag matches the entered value', async ({ page }) => {
        await fillValidForm(page);
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('tag-flight-number')).toHaveText('PS1234');
    });

    test('8. Tag number format matches TAG-YYYYMMDD-XXXXX', async ({ page }) => {
        await fillValidForm(page);
        await page.getByTestId('generate-tag-button').click();
        const tagNumber = await page.getByTestId('tag-number').textContent();
        expect(tagNumber).toMatch(/TAG-\d{8}-\d{5}/);
    });

    test('9. Barcode is visible on the generated tag', async ({ page }) => {
        await fillValidForm(page);
        await page.getByTestId('generate-tag-button').click();
        await expect(page.getByTestId('tag-barcode')).toBeVisible();
    });
});
