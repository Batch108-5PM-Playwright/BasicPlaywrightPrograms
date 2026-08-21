import {test , expect , chromium} from '@playwright/test'

test("Launch the FaceBook Home Page", async()=>{

    const bEng = await chromium.launch();
    const bCnt = await bEng.newContext();
    const mypage = await bCnt.newPage();

    await mypage.goto("https://www.facebook.com/");

    await mypage.waitForTimeout(2000);

})

