import { test, expect } from '@playwright/test';

    const testParameters = ['Simple Computer'];
    const productPriceMap = {};
    let page;

test.describe.serial('DemoShop Tests Price Validation', () => {
    test.beforeAll(async ({ browser }) => {
        //Incognito context to ensure clean session for login
        const context = await browser.newContext();
        page = await context.newPage();

  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).fill('JC999@yahoo.com');
  await page.getByRole('textbox', { name: 'Password:' }).fill('admin123');
  await page.getByRole('button', { name: 'Log in' }).click();

  await page.getByRole('link', { name: 'Computers' }).nth(1).click();
  await expect(page.getByRole('heading', { name: 'Computers' })).toBeVisible();
  await page.getByRole('link', { name: 'Desktops' }).nth(1).click();
  await page.locator("//a[normalize-space()='Simple Computer']//parent::h2[@class='product-title']//following-sibling::div[@class='add-info']//div//input[@value='Add to cart']").click();
  await expect(page.getByRole('heading', { name: 'Simple Computer' })).toBeVisible();
  await page.getByRole('radio', { name: 'Slow' }).check();
  await expect(page.locator('#product-details-form')).toContainText('800.00');
  const productName = await page.locator("//h1[normalize-space()='Simple Computer']").textContent();
  const price = await page.locator("//h1[normalize-space()='Simple Computer']//parent::div[@class='product-name']//following-sibling::div[@class='prices']//div//span[@itemprop='price']").textContent();

  console.log [productName.trim()];
  console.log (price);

  if (productName && price) {
        productPriceMap[productName.trim()] = price.trim();
        console.log (productPriceMap);
      }
    });


  for (const Product of testParameters) {
    test(`Validate and order product: ${Product}`, async () => {
      // Navigate to Order Page

        await page.locator('#add-to-cart-button-75').click();
        await page.getByRole('link', { name: 'shopping cart', exact: true }).click();
        await expect(page.locator('h1')).toContainText('Shopping cart');
  
      const priceLocator = page.locator("//a[@class='product-name' and @href='/simple-computer']//parent::td[@class='product']//following-sibling::td[3]//span[2]");
      const actualPrice = await priceLocator.textContent();

      const expectedPrice = productPriceMap[Product];
      expect(actualPrice).toBe(expectedPrice);


});

  }

test.afterAll('Logout from the application', async () => {
  await page.locator("//a[@class='product-name' and @href='/simple-computer']//parent::td//preceding-sibling::td[@class='remove-from-cart']//input").check();
  await page.getByRole('button', { name: 'Update shopping cart' }).click();
  await page.getByRole('link', { name: 'Log out' }).click();
  await expect(page.locator('body')).toContainText('Log in');
});

});
