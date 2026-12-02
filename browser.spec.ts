
import {chromium,test} from '@playwright/test'

test('launch browser', async()=>{

    let browser=await chromium.launch({headless:false})
    let context=await browser.newContext()
    let page=await context.newPage()
    await page.goto('https://www.amazon.in/')
    await page.waitForTimeout(10000)
} )
