import{test , expect} from '@playwright/test'

test("Test Case on Label Locator", async({page})=>
{
    await page.goto("file:///C:/My Personal/Batches/PlayWright WebElements/ByLabel.html");
    await page.getByLabel("Username").fill("12345good")


    await page.waitForTimeout(2000);



})