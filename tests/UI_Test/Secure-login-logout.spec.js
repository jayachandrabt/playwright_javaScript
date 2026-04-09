import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Login.aspx?ReturnUrl=%2fsamples%2fTestComplete11%2fWebOrders%2fDefault.aspx');
  await page.getByRole('textbox', { name: 'Username:' }).fill('Tester');
  //await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('test');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Default.aspx');
  //await page.getByRole('link', { name: 'Logout' }).click();
  //await page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Login.aspx?ReturnUrl=%2fsamples%2fTestComplete11%2fWebOrders%2fDefault.aspx');
  //await expect(page.locator('#ctl00_MainContent_login_button')).toContainText('Login');

  await page.getByRole('link', { name: 'Logout' }).click();
  timeout: 5000;
  await page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Login.aspx?ReturnUrl=%2fsamples%2fTestComplete11%2fWebOrders%2fDefault.aspx');
  await expect(page.locator('#ctl00_MainContent_login_button')).toContainText('Login');
});