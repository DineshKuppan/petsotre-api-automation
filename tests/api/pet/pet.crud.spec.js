const { test, expect } = require('@playwright/test');

test.describe('Pet CRUD Operations', () => {
  let apiContext;
  
  test.beforeAll(async ({ playwright }) => {
    apiContext = await playwright.request.newContext({
      baseURL: process.env.API_BASE_URL || 'https://petstore.swagger.io/v2'
    });
  });
  
  test.afterAll(async () => {
    await apiContext.dispose();
  });

  test('should create a new pet successfully', async () => {
    const petData = {
      id: Math.floor(Math.random() * 10000),
      name: `TestPet_${Date.now()}`,
      status: "available",
      photoUrls: ["https://example.com/photo1.jpg"]
    };

    const response = await apiContext.post('/pet', {
      data: petData
    });

    expect(response.status()).toBe(200);
    
    const responseBody = await response.json();
    expect(responseBody.id).toBe(petData.id);
    expect(responseBody.name).toBe(petData.name);
  });

  test('should get pet by ID', async () => {
    const response = await apiContext.get('/pet/1');
    expect([200, 404]).toContain(response.status());
  });
});
