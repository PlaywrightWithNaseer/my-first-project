import{test,expect} from "@playwright/test"

test("naseer",async({page})=>{
  await page.goto("https://www.google.com/")

  //approach

 let link = page.locator("a")

 console.log( await link.count())

  await expect(link).toHaveCount(25)

// apprach 2

 let link1= await page.locator("a").all()

 console.log("how many links",link1.length)

expect(link1).toHaveLength(3)



 //approach 3


})
test.only("only i nee", async({page})=>{
await page.goto("https://www.google.com/")
let modern = await page.locator("#SIvCob a" ).first().textContent()
console.log(modern)
})


test("allLinks",async({page})=>{

 await page.goto("https://www.google.com/")

let allLinks = await page.locator("a").first().textContent()
let secondLink = await page.locator("a").nth(5).textContent()

console.log(secondLink)

console.log(allLinks)
}) 
    