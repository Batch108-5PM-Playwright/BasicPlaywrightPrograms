import {test, expect} from '@playwright/test'

test.beforeAll("Need internet and an update browser", async()=>
{
    console.log("Connected to the Internet")
})

test.beforeEach("Launch the application", async()=>
{
    console.log("Application home page Opened")
})

test.afterEach("Close the eapplication", async()=>
{
    console.log("Logout from the application")
})

test.afterAll("Close the Browser", async()=>
{
    console.log("Shut Down the Laptop")
})
test("Test Case1", async()=>
{
    console.log("---Hai I am Test Case 1----");
})

test("Test Case2", async()=>
{
    console.log("---Hai I am Test Case 2----");
})


