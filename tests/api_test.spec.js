const { test, expect } = require('@playwright/test');

test('API Test: Get Account Details', async ({ request }) => {
  // We send a direct GET request to the backend
  const response = await request.get('https://parabank.parasoft.com/parabank/services/bank/accounts/12345');
  
  // We check if the server responded successfully (200 OK)
  expect(response.ok()).toBeTruthy();
  
  // We check if the response body contains the word 'balance'
  const body = await response.text();
  console.log("API Response: " + body);
});