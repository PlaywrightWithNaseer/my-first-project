import{test, expect} from "@playwright/test"


test("all checkboxes ",async({page})=>{


    await page.goto("https://demo.automationtesting.in/Register.html")



   let status = page.locator("#checkbox2")

   await status.check()

   expect(status).toBeChecked()

   await page.waitForTimeout(4000)

})
// approach

test("tables inside checkboxes how to find that  ",async({page})=>{


    await page.goto("https://echoecho.com/htmlforms09.htm")
    

   let stess = page.locator(".table5:nth-child(1)")

 let re =  stess.locator('[value="Milk"]')
 await re.check()

  expect(re).toBeChecked()

  await page.waitForTimeout(5000)





})


// radio buttons 


test.only("radio buttons ",async({page})=>{


    await page.goto("https://demo.automationtesting.in/Register.html")


let ress =    page.locator('[value="Male"]')



await ress.check()
expect(ress).toBeChecked()

await page.waitForTimeout(5000)


})