const { test, expect } = require('@playwright/test');

test('Create a brand new account', async ({ page }) => {
    // Generate a unique username so we don't get 'User already exists'
    const uniqueUser = 'QA_Tester_' + Math.floor(Math.random() * 10000);

    await page.goto('https://parabank.parasoft.com/parabank/register.htm');

    // Fill out the long form
    await page.locator('input[id="customer.firstName"]').fill('Test');
    await page.locator('input[id="customer.lastName"]').fill('User');
    await page.locator('input[id="customer.address.street"]').fill('123 AI Lane');
    await page.locator('input[id="customer.address.city"]').fill('TechCity');
    await page.locator('input[id="customer.address.state"]').fill('CA');
    await page.locator('input[id="customer.address.zipCode"]').fill('90210');
    await page.locator('input[id="customer.ssn"]').fill('000-00-0000');

    // The credentials we will use for future logins
    await page.locator('input[id="customer.username"]').fill(uniqueUser);
    await page.locator('input[id="customer.password"]').fill('P@ssword123');
    await page.locator('input[id="repeatedPassword"]').fill('P@ssword123');

    await page.locator('input[value="Register"]').click();

    // Verify success
    const welcomeMsg = page.locator('.title');
    await expect(welcomeMsg).toContainText('Welcome ' + uniqueUser);
    
    console.log(`New User Created: ${uniqueUser}`);
});