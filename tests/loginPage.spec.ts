import{test,expect} from "@playwright/test"
test("naseer",async({page})=>{
await page.goto("https://www.saucedemo.com/")


//approach 2
await page.locator("#user-name").fill("standard_user")
await page.locator("#password").fill("secret_sauce")
await page.click("#login-button")
await page.waitForTimeout(3000)

})