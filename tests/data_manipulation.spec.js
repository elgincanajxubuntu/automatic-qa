const { test, expect } = require('@playwright/test');

test('Data Manipulation: Fake a Million Dollar Balance', async ({ page }) => {
    // 1. INTERCEPT the Account API call
    // We tell Playwright: "When the browser asks for account details, I will provide a fake answer."
    await page.route('**/services/bank/accounts/**', async route => {
        const response = await route.fetch(); // Let the real request go through first
        const json = await response.json();   // Get the real data
        
        // 2. MODIFY the data in flight
        json.balance = 1000000.00; // Let's pretend we're rich
        
        // 3. SEND the fake data back to the browser
        await route.fulfill({ response, json });
    });

    // 4. Log in and watch the magic
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');
    await page.locator('input[name="username"]').fill('john');
    await page.locator('input[name="password"]').fill('demo');
    await page.locator('input[value="Log In"]').click();

    // 5. VERIFY the UI displays our 'faked' data
    const balanceDisplay = page.locator('td:nth-child(2)').first();
    await expect(balanceDisplay).toHaveText('$1000000.00');
    
    console.log("UI successfully displayed the intercepted fake balance!");
});