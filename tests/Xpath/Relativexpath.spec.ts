import {test , expect} from '@playwright/test'

test("Test Case on Relative Xpath", async({page})=>
{
    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");

    await page.locator("//input[@name = 'txtUserName']").fill("selenium");
    await page.locator("//input[@type='password']").fill("cypress");
    await page.locator("//input[@value='Login']").click();


    await page.waitForTimeout(3000);



})