import{test , expect} from '@playwright/test'

test("Test Case on Place Holder  Locator", async({page})=>
{
    await page.goto("file:///C:/My Personal/Batches/PlayWright WebElements/PlaceHolderPro.html");

    await page.getByPlaceholder("Username").fill("Holidays")
    await page.getByPlaceholder("Password").fill("home sick")
    await page.getByPlaceholder("Email address").fill("please@help.com")
    await page.getByPlaceholder("Enter your comments").fill("No more information")





    await page.waitForTimeout(2000);



})