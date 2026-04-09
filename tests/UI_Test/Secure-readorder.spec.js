import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Login.aspx?ReturnUrl=%2fsamples%2fTestComplete11%2fWebOrders%2fDefault.aspx');
  await page.getByRole('textbox', { name: 'Username:' }).fill('tester');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('test');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Default.aspx');
  //await page.getByRole('row', { name: 'Paul Brown ScreenSaver 2 03/12/2010 5, Ringer Street Las Vegas, NV US 748 MasterCard 123456789012 02/07 Edit', exact: true }).getByRole('button').click();
  //await expect(page.locator('#ctl00_MainContent_fmwOrder_txtName')).toBeVisible();
  await expect(page.locator('#ctl00_MainContent_fmwOrder_txtName')).toHaveValue('Paul Brown');
  await expect(page.locator('#ctl00_MainContent_fmwOrder')).toContainText('Product Information');
  //await page.getByRole('link', { name: 'Logout' }).click();
  //await page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Login.aspx?ReturnUrl=%2fsamples%2fTestComplete11%2fWebOrders%2fDefault.aspx');
  //await expect(page.getByText('In order to log in Orders')).toBeVisible();
  //await expect(page.locator('#aspnetForm')).toContainText('In order to log in Orders sample use the following information:');
});