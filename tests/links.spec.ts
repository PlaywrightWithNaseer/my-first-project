import {test,expect} from "@playwright/test"
test("naseer",async({page})=>{
    await page.goto("https://www.naukri.com/mnjuser/homepage")
   await expect(page).toHaveTitle("Naukri Logo");
   await expect(page).toHaveURL("https://www.naukri.com/mnjuser/homepage")
})