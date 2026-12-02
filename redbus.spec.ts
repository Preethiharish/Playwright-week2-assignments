import {test,chromium,webkit} from "@playwright/test"

test('Redbus', async () => {

    let browserlaunch = await chromium.launch({headless:false,channel:"msedge"})
    let context= await browserlaunch.newContext()
    let page=await context.newPage()
    await page.goto("https://www.redbus.in")
    console.log(page.title())
    console.log(page.url())

})

test('flipkart', async () => {

    let browserlaunch = await webkit.launch({headless:false})
    let context= await browserlaunch.newContext()
    let page=await context.newPage()
    await page.goto("https://www.flipkart.com")
    console.log(page.title())
    console.log(page.url())

})