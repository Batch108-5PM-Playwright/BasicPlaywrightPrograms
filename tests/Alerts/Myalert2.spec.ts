import{test , expect} from '@playwright/test'

test("Test Case on Handling Alerts - OK", async({page})=>
{
    await page.goto("file:///C:/My Personal/Batches/Selenium Elements/Alert Message.html") 

    

    page.on("dialog", async(w)=>
    {
        await page.waitForTimeout(2000);
        console.log("OK ---> " +w.type());   //alert
        console.log(w.message()) 
        w.accept();  //clicks on OK
    })

    await page.locator("//button").click();


    await page.waitForTimeout(4000);


})

