import{test , expect} from '@playwright/test'

test("Test Case on Handling Alerts - OK", async({page})=>
{
    await page.goto("file:///C:/My Personal/Batches/Selenium Elements/AlertsOkCancel.html") 

    

    page.on("dialog", async(w)=>
    {
        await page.waitForTimeout(2000);
        console.log("OK and Cancel---> " +w.type());   //confirm
        console.log(w.message()) 
       // w.accept();  //clicks on OK
       w.dismiss();
    })

    await page.locator("//button").click();


    await page.waitForTimeout(4000);


})

