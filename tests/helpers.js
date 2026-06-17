/**
 * Fills all form fields with valid data.
 * @param {import('@playwright/test').Page} page
 */
export async function fillValidForm(page) {
    await page.getByTestId('input-first-name').fill('John');
    await page.getByTestId('input-last-name').fill('Smith');
    await page.getByTestId('input-passport-id').fill('AB123456');
    await page.getByTestId('input-flight-number').fill('PS1234');
    await page.getByTestId('input-baggage-weight').fill('20');
    await page.getByTestId('input-counter-number').fill('5');
}
