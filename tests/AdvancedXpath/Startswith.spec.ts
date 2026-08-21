import {test , expect} from '@playwright/test'

test("Test Case on Starts-with", async({page})=>
{
    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");

    await page.locator("//input[starts-with(@name, 'txtU')]").fill("hello");
    await page.locator("//input[starts-with(@type , 'pas')]").fill("hello");
    await page.locator("//input[starts-with(@value , 'Lo')]").click();


    await page.waitForTimeout(3000);



})