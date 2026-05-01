import{test,expect} from "@playwright/test"
test("dropdown",async({page})=>{
await page.goto("https://demo.automationtesting.in/Register.html")


 await page.selectOption("#Skills",{value:"Adobe Photoshop"})

await  page.waitForTimeout(2000)


await page.selectOption("#Skills",{label:"Adobe InDesign"})

await page.selectOption("#Skills",{index:74})



})





