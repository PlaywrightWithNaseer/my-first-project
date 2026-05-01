import{test,expect} from "@playwright/test"
test("varite",async({page})=>{
await page.goto("https://www.varite.com/")
await expect(page).toHaveTitle("VARITE")
page.fill(".placeholder","virat")
await page.waitForTimeout(3000)


})