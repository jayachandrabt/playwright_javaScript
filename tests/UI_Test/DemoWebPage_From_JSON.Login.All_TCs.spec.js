
import { readFileSync } from "fs"; //to read any file and to read data from external file its like import..
import { test, expect } from "@playwright/test";

// Reads the JSON file and saves it
let objects = readFileSync("./tests/TestData/DemoWebShop_Login.json");
const users = JSON.parse(objects);

for (const record of users) {
  test(`OrangeHRM: ${record.test_case}`, async ({ page }) => {
    //console.log(record.name, record.password, record.exp_result);

    /*await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByPlaceholder("Username").fill(record.name);
    await page.getByPlaceholder("Password").fill(record.password);
    await page.getByRole("button", { name: "Login" }).click();
    */

  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).fill(record.name);
  await page.getByRole('textbox', { name: 'Password:' }).fill(record.password);
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.waitForTimeout(3000);


    let msg;
    if ("Log out" == record.exp_result) {
      
      msg = page.locator("(//a[normalize-space()='Log out'])[1]");
      console.log(msg);
      //await expect(page.locator("(//a[normalize-space()='Log out'])[1]")).toContainText('Log out');
      await expect(msg).toHaveText(record.exp_result);
      //logout
      await page.getByRole('link', { name: 'Log out' }).click();
      await expect(page.locator('body')).toContainText('Log in');
      await page.waitForLoadState();

    }
    else if('No customer account found' == record.exp_result)
      {
        //msg = page.locator("//span[text()='Required']");
        msg = page.getByText('No customer account found')
        await expect(msg).toHaveText(record.exp_result);

      }
     else
      {
      
      msg = await page.getByText('The credentials provided are incorrect')
      await expect(msg).toHaveText(record.exp_result);
    }
     //console.log(msg)
  });
}
