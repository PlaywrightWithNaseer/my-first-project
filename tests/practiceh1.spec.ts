import {test,expect} from "@playwright/test"
test("chatgpt",async({page})=>{
await page.goto("https://chatgpt.com/")
await expect(page).toHaveURL("https://chatgpt.com/")
await expect(page).toHaveTitle("ChatGPT")
await page.waitForTimeout(3000)




})