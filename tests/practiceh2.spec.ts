import{test,expect} from "@playwright/test"
test("blabla",async({page})=>{
await page.goto("https://www.blablacar.in/")
await expect(page).toHaveURL("https://www.blablacar.in/")
 await expect(page).toHaveTitle("Share Rides, Save Money with Carpool | BlaBlaCar")

})