const { test, expect } = require('@playwright/test');

test('Mocking: Verify UI handles a Server Crash', async ({ page }) => {
    // 1. THE MOCK: Before we do anything, tell Playwright to intercept the transfer call
    await page.route('**/transfer.do**', async route => {
        await route.fulfill({
            status: 500, // Simulate a total server crash
            contentType: 'text/plain',
            body: 'Internal Server Error - Database is Down!',
        });
    });

    // 2. Log in and navigate
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');
    await page.locator('input[name="username"]').fill('john'); // Using john is fine here
    await page.locator('input[name="password"]').fill('demo');
    await page.locator('input[value="Log In"]').click();
    await page.click('text=Transfer Funds');

    // 3. Trigger the transfer
    await page.waitForTimeout(1000); 
    await page.locator('#amount').fill('9999');
    await page.locator('input[value="Transfer"]').click();

// We target the specific text that appears during a 500 crash
    const errorMsg = page.getByText('An internal error has occurred');
    await expect(errorMsg).toBeVisible();
    
    console.log("Success: The UI correctly showed an error when the API crashed.");
});

