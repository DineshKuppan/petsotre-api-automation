const { test, expect } = require('@playwright/test');

test.describe('Store Inventory', () => {
  let apiContext;
  
  test.beforeAll(async ({ playwright }) => {
    apiContext = await playwright.request.newContext({
      baseURL: process.env.API_BASE_URL || 'https://petstore.swagger.io/v2'
    });
  });
  
  test.afterAll(async () => {
    await apiContext.dispose();
  });

  test('should get store inventory', async () => {
    const response = await apiContext.get('/store/inventory');
    expect(response.status()).toBe(200);
    
    const inventory = await response.json();
    expect(typeof inventory).toBe('object');
  });
});
