import { test, expect } from '@playwright/test';

test.describe.serial('DemoShop Tests', () => {
    test.setTimeout(120000); //Settimeout for all tests in this block to 2 minutes
    // Global variable to store the browser page instance
    let page;

test.beforeAll('Login to Application', async ({ browser }) => {
    page = await browser.newPage();
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).fill('JC999@yahoo.com');
  await page.getByRole('textbox', { name: 'Password:' }).fill('admin123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.locator('body')).toContainText('JC999@yahoo.com');
  await expect(page.locator('body')).toContainText('Log out');
});

test('Add to Cart', async () => {
  await page.getByRole('link', { name: 'Computers' }).nth(1).click();
  await expect(page.getByRole('heading', { name: 'Computers' })).toBeVisible();
  await page.getByRole('link', { name: 'Desktops' }).nth(1).click();
  await page.getByRole('button', { name: 'Add to cart' }).nth(3).click();
  await expect(page.getByRole('heading', { name: 'Simple Computer' })).toBeVisible();
  await page.getByRole('radio', { name: 'Slow' }).check();
  await page.locator('#add-to-cart-button-75').click();
  await page.getByRole('link', { name: 'shopping cart', exact: true }).click();
  await expect(page.locator('h1')).toContainText('Shopping cart');
  await expect(page.locator('body')).toContainText('Simple Computer');
  await expect(page.locator('body')).toContainText('Processor: SlowRAM: 2 GBHDD: 320 GB');
  await page.waitForTimeout(3000);
});

test('Edit the Cart', async () => {
  await page.getByRole('link', { name: 'Edit' }).click();
  await page.getByRole('checkbox', { name: 'Image Viewer' }).check();
  await page.getByRole('checkbox', { name: 'Office Suite' }).check();
  await page.getByRole('button', { name: 'Update' }).click();
  await page.getByRole('link', { name: 'shopping cart', exact: true }).click();
  await expect(page.locator('h1')).toContainText('Shopping cart');
  await expect(page.locator('body')).toContainText('Simple Computer');
  await expect(page.locator('body')).toContainText('Processor: SlowRAM: 2 GBHDD: 320 GBSoftware: Image ViewerSoftware: Office Suite');
});
  
test('Remove from Cart', async () => {
  await page.locator('input[name="removefromcart"]').check();
  await page.getByRole('button', { name: 'Update shopping cart' }).click();
  await expect(page.locator('body')).toContainText('Your Shopping Cart is empty!');
  await page.waitForTimeout(3000);
  await page.getByRole('link', { name: 'Tricentis Demo Web Shop' }).click();
});


test.afterAll('Logout from the application', async () => {
  await page.getByRole('link', { name: 'Log out' }).click();
  await expect(page.locator('body')).toContainText('Log in');
});

});