import {test,expect} from "@playwright/test"
//approach 1
test("naseer",async({page})=>{
   await page.goto("https://www.google.com/")
await expect(page).toHaveTitle("Google")
await page.fill("#APjFqb","virat kohli")
 await page.waitForTimeout(2000)

//approach 2
await page.locator("#APjFqb").fill("dhoni")
await page.waitForTimeout(2000)

//approach 3
let sher=page.locator("#APjFqb")
sher.fill("raina")
await page.waitForTimeout(2000)

})
