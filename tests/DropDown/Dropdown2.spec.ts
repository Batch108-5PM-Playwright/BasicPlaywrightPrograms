import {test , expect} from '@playwright/test'

test("Test Case on Halding Drop Down", async({page})=>
{

    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");

    await page.locator("//input[@type='text']").fill("selenium");
    await page.locator("//input[@type='password']").fill("cypress");
    await page.locator("//input[@type='Submit']").click();

    const FM = page.frameLocator("iframe#rightMenu");

    const DD = await FM.locator("select#loc_code").count();

    console.log("Hurry Element I have seen drop down in the page")

    await page.waitForTimeout(5000);






})