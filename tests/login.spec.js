const { test, expect } = require('@playwright/test');

test.use({
  launchOptions: { slowMo: 1000 }, // Slowed down so you can see the victory
});

test('Login with the NEW user we just created', async ({ page }) => {
    // 1. Go to ParaBank
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');

    // 2. USE YOUR NEW CREDENTIALS HERE
    // Replace 'QA_Tester_XXXX' with the username you saw in your terminal earlier!
await page.locator('input[name="username"]').fill('QA_Tester_5939');
    await page.locator('input[name="password"]').fill('P@ssword123');
    await page.locator('input[value="Log In"]').click();

    // 3. Verify the Dashboard loads for THIS user
    const welcomeText = page.locator('.smallText');
    await expect(welcomeText).toContainText('Welcome');
    
    // 4. Verify the "Accounts Overview" heading
    await expect(page.getByRole('heading', { name: 'Accounts Overview' })).toBeVisible();

    console.log("Back in business! Login successful.");
});