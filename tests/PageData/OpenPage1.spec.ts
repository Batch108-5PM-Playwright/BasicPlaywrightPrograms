import {test , expect} from '@playwright/test'

test("Launch the FaceBook Home Page", async({page})=>{

    await page.goto("https://www.facebook.com/");

    await page.waitForTimeout(2000);

})

