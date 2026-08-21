import {test , expect} from '@playwright/test'

test("Test Case on following Sibling", async({page})=>
{
    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");

    await page.locator("//table[@cellpadding = '3']//following-sibling::input").fill("selenium");
    await page.locator("//table[@cellpadding = '3']//following-sibling::input//following::input[1]").fill("cypress");
    await page.locator("//table[@cellpadding = '3']//following-sibling::input//following::input[2]").click();

    await page.waitForTimeout(1000);

    const T : any = await page.locator("//li[text()='Welcome selenium']").textContent();  //used to get the text from the webpage

    console.log(T);


    await page.waitForTimeout(3000);



})