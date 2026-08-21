import {test , expect} from '@playwright/test'
import jsondata from 'fs'

test("Reading Json Data", async({page})=>
{
    const jdata = JSON.parse(jsondata.readFileSync('./MyJson/EmpInfo.json' , 'utf-8'));

    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.locator(jdata.XUN).fill(jdata.UN);
    await page.locator(jdata.XPWD).fill(jdata.PWD);
    await page.locator(jdata.XSUB).click();


    await page.waitForTimeout(3000);



})