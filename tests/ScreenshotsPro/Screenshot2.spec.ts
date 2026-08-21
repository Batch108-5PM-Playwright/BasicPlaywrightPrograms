import {test , expect} from '@playwright/test'

test("Test Case on Screenshot Xpath", async({page})=>
{
    await page.goto("https://www.ebay.com/");

    await page.waitForTimeout(5000);

    await page.screenshot({path : './TestEvidences/EbayHomepage.jpg', fullPage : true});

     


    await page.waitForTimeout(3000);



})