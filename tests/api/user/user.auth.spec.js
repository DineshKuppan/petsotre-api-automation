const { test, expect } = require('@playwright/test');

test.describe('User Authentication', () => {
  let apiContext;
  
  test.beforeAll(async ({ playwright }) => {
    apiContext = await playwright.request.newContext({
      baseURL: process.env.API_BASE_URL || 'https://petstore.swagger.io/v2'
    });
  });
  
  test.afterAll(async () => {
    await apiContext.dispose();
  });

  test('should login user', async () => {
    const response = await apiContext.get('/user/login', {
      params: {
        username: 'testuser',
        password: 'testpass'
      }
    });

    expect(response.status()).toBe(200);
  });

  test('should logout user', async () => {
    const response = await apiContext.get('/user/logout');
    expect(response.status()).toBe(200);
  });
});
