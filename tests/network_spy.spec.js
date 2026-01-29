const { test, expect } = require('@playwright/test');

test('Verify Transfer API Response', async ({ page }) => {
    // 1. Log in (Use your unique user)
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');
    await page.locator('input[name="username"]').fill('QA_Tester_714');
    await page.locator('input[name="password"]').fill('P@ssword123');
    await page.locator('input[value="Log In"]').click();

    // 2. Go to Transfer Funds
    await page.click('text=Transfer Funds');

    // 3. SET THE SPY: We tell Playwright to wait for the specific 'transfer.do' network call
    const responsePromise = page.waitForResponse(response => 
        response.url().includes('transfer.do') && response.status() === 200
    );

    // 4. Trigger the transfer (Select accounts and click)
    // Note: ParaBank might need a second to load account IDs in the dropdowns
    await page.waitForTimeout(2000); 
    await page.locator('#amount').fill('10.00');
    await page.locator('input[value="Transfer"]').click();

    // 5. THE ASSERTION: This waits until the network call actually finishes
    const response = await responsePromise;
    console.log('Transfer Network Status:', response.status());

    // 6. Final UI Check
    await expect(page.locator('#showResult')).toContainText('Transfer Complete!');
});