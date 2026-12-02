

import {chromium, test} from "@playwright/test"

 test('Launch browser',async ({page}) => {

//let browser=await chromium.launch({headless:false,channel:"msedge"})

// let context=await browser.newContext()

// let page=await context.newPage()

 await page.goto('https://www.amazon.in/')

 await page.waitForTimeout(10000)
  
}) 