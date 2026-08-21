import {test , expect} from '@playwright/test'

test("Test Case on Mouse Actions", async({page})=>
{

    await page.goto("https://www.ebay.com/");

    await page.waitForTimeout(3000);

await page.locator("//a[text()='Registration']").scrollIntoViewIfNeeded();

    await page.waitForTimeout(3000);

   await page.locator("//a[text()='Registration']").click();
    
    await page.waitForTimeout(5000);






})