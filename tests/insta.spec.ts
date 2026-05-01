import{test,expect} from "@playwright/test"
test("insta",async({page})=>{
   await page.goto("https://www.instagram.com/?hl=en")
 await expect (page).toHaveTitle("Instagram")
await expect (page).toHaveURL("https://www.instagram.com/?hl=en")


await page.waitForTimeout(3000)
}) 