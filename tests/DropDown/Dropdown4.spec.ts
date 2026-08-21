import {test , expect} from '@playwright/test'

test("Test Case on Halding Drop Down", async({page})=>
{

    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");

    await page.locator("//input[@type='text']").fill("selenium");
    await page.locator("//input[@type='password']").fill("cypress");
    await page.locator("//input[@type='Submit']").click();

    const FM = page.frameLocator("iframe#rightMenu");

    const DDL = FM.locator("select#loc_code");   //dropdown variable as DDL

    const DDcount =  await DDL.locator("//option").count();

    console.log("The Number of elements under the drop down are : " +DDcount)

    const DDValues = await DDL.locator("//option").allTextContents()

    console.log(DDValues);


    await page.waitForTimeout(5000);






})