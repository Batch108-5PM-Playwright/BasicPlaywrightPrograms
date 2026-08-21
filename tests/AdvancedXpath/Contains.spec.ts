import {test , expect} from '@playwright/test'

test("Test Case on Contains", async({page})=>
{
    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");

    await page.locator("//input[contains(@name, 'tUs')]").fill("hello");
    await page.locator("//input[contains(@type , 'ssw')]").fill("hello");
    await page.locator("//input[contains(@value , 'gi')]").click();


    await page.waitForTimeout(3000);



})