import {test , expect} from '@playwright/test'

test("Test Case on Check Box", async({page})=>
{

    await page.goto("file:///C:/My Personal/Batches/Selenium Elements/Country Check box.html");

    await page.locator("//input[4]").check();

    await page.waitForTimeout(5000);






})