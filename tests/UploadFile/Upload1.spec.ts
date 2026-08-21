import {test , expect} from '@playwright/test'

test("Test Case on Upload Employee Photo", async({page})=>
{
    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");

    await page.locator("//input[@type='text']").fill("selenium");
    await page.locator("//input[@type='password']").fill("cypress");
    await page.locator("//input[@type='Submit']").click();

    await page.waitForTimeout(2000);

    await page.locator("li#pim").hover();
    await page.waitForTimeout(1000);
    await page.locator("//span[text()='Add Employee']").click();

    //const F  = page.frameLocator("iframe#rightMenu");
    //await F.locator("input#txtEmployeeId").clear();
    //await F.locator("input#txtEmployeeId").type("556677");
    await page.frameLocator("iframe#rightMenu").locator("input#txtEmployeeId").fill("556677");
    await page.frameLocator("iframe#rightMenu").locator("input#txtEmpLastName").fill("Tiger");
    await page.frameLocator("iframe#rightMenu").locator("input#txtEmpFirstName").fill("Lion");
    await page.frameLocator("iframe#rightMenu").locator("input#txtEmpMiddleName").fill("Elephant");
    await page.frameLocator("iframe#rightMenu").locator("input#txtEmpNickName").fill("Jaguar");

    await page.waitForTimeout(2000);

    await page.frameLocator("iframe#rightMenu").locator("input#photofile").setInputFiles("C:/My Personal/Batches/Batch112_12PM_Selenium/Images/Variables.jpg");
    
    await page.waitForTimeout(7000);


})