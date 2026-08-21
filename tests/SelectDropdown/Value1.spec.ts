import {test , expect} from '@playwright/test'

test("Test Case on Select Based on Value", async({page})=>
{

    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");

    await page.locator("//input[@type='text']").fill("selenium");
    await page.locator("//input[@type='password']").fill("cypress");
    await page.locator("//input[@type='Submit']").click();

    const FM = page.frameLocator("iframe#rightMenu");

    const DDL = FM.locator("select#loc_code");   //dropdown variable as DDL

     await page.waitForTimeout(2000);

     await DDL.selectOption({value : "6"})

    
    await page.waitForTimeout(5000);






})