import {test , expect} from '@playwright/test'

test("Test Case on Mouse Actions", async({page})=>
{

    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");

    await page.locator("//input[@type='text']").fill("selenium");
    await page.locator("//input[@type='password']").fill("cypress");
    await page.locator("//input[@type='Submit']").click();

   console.log("After Login Title is : " +await page.title()) 

    await page.waitForTimeout(2000);

    await page.locator("li#help").hover();
    await page.waitForTimeout(2000);
    await page.locator("//span[text()='Forum']").click(); 
    await page.waitForTimeout(8000);
    console.log("After Click on Forum the Title is : " +await page.title()) 







})