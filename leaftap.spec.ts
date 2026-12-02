import {test} from "@playwright/test"

test ("leaftap login", async ({page}) => {

    await page.goto("https://leaftaps.com/opentaps/control/main")
    await page.getByLabel('Username').fill("democsr2")
    await page.getByLabel('Password').fill("crmsfa")
    await page.getByRole('button',{name:"Login"}).click()
   await page.waitForTimeout(3000)
    
}
    
 )