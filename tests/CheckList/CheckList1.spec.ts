import {test , expect} from '@playwright/test'

test("Test case on Handling Check List", async({page})=>
{
    await page.goto("file:///C:/My Personal/Batches/Selenium Elements/Country Name.Htm");

    
    console.log("The Number of Countries : " +await page.locator("//option").count());



    await page.waitForTimeout(3000);



})