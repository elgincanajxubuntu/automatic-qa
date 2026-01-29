const { test, expect } = require('@playwright/test');

test('Verify Swag Labs Login', async ({ page }) => {
    // 1. Go to the site
    await page.goto('https://www.saucedemo.com/');

    // 2. Login
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');

    // 3. Verify we are on the products page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    const title = page.locator('.title');
    await expect(title).toHaveText('Products');
});