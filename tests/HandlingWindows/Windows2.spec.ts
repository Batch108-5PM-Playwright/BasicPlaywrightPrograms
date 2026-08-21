import{test, expect} from '@playwright/test'

test("Test Case on Handling Windows", async({browser})=>
{
    const ctext = await browser.newContext();
    const ppage = await ctext.newPage();

    await ppage.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");

    await ppage.waitForTimeout(1000);

    await ppage.locator("//input[@type='text']").fill("selenium");
    await ppage.locator("//input[@type='password']").fill("cypress");
    await ppage.locator("//input[@type='Submit']").click();

    await ppage.waitForTimeout(1000);

   console.log("Title after login into the application : " +await ppage.title()) 

    await ppage.locator("li#help").hover();
    await ppage.waitForTimeout(3000);


    const [cpage] = await Promise.all
    (
        [
            ctext.waitForEvent("page"),
            await ppage.locator("//span[text()='Support']").click()
        ]
    )

    await cpage.waitForTimeout(7000);
    console.log("Title after login click on  support : " +await cpage.title()) 
    await cpage.waitForTimeout(2000);
    await ppage.bringToFront();   //navigates to parent page
    await ppage.waitForTimeout(3000);
    await cpage.bringToFront();   //navigates to child page
    await cpage.waitForTimeout(3000);
    await ppage.bringToFront();   //navigates to parent page
    await ppage.waitForTimeout(3000);
})