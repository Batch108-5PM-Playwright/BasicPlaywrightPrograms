import {test , expect} from '@playwright/test'

test("Test Case on Screenshot Xpath", async({page})=>
{
    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");

    await page.waitForTimeout(1000);

    await page.screenshot({path : './TestEvidences/Homepage.jpg'});

    await page.locator("//input[@name = 'txtUserName']").fill("selenium");
    await page.locator("//input[@type='password']").fill("cypress");

    await page.waitForTimeout(1000);

    await page.locator("//table[@cellpadding='3']").screenshot({path : './TestEvidences/Table.jpg'})
    
    await page.waitForTimeout(1000);
    await page.locator("//input[@value='Login']").screenshot({path : './TestEvidences/Login.jpg'})
    
    await page.locator("//input[@value='Login']").click();

     


    await page.waitForTimeout(3000);



})