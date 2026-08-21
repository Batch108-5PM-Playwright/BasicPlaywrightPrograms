import {test , expect} from '@playwright/test'

test("Test case on Handling Check List", async({page})=>
{
    await page.goto("file:///C:/My Personal/Batches/Selenium Elements/Country Name.Htm");

    
    console.log("The Number of Countries : " +await page.locator("//option").count());

    await page.keyboard.down("Control");
    await page.waitForTimeout(1000);
    await page.locator("//option").nth(1).click();
    await page.waitForTimeout(1000);
    await page.locator("//option").nth(7).click();
    await page.waitForTimeout(1000);
    await page.locator("//option").nth(12).click();


    await page.waitForTimeout(7000);



})