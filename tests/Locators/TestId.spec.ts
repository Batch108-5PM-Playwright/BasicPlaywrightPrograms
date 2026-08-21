import{test , expect} from '@playwright/test'

test("Test Case on Test ID  Locator", async({page})=>
{
    await page.goto("file:///C:/My Personal/Batches/PlayWright WebElements/ByTestID.html");

   await page.getByTestId("login-button").click();
   await page.waitForTimeout(1000);
   await page.goBack();
   await page.waitForTimeout(1000);
   await page.getByTestId("username-input").fill("Happy Happy");
   await page.waitForTimeout(1000);
   const U = await page.getByTestId("profile-card").textContent();  //will get the text from the webelement
   console.log(U);

   
   await page.waitForTimeout(2000);



})