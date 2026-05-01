//approach 1 to know the lenth of link
import{test,expect} from "@playwright/test"
test("total length",async({page})=>{
await page.goto("https://www.google.com/")
let pagelinks=await page.locator("a").allTextContents()
console.log(pagelinks.length)

})

//approach 2 to know number of links 
test("how many",async({page})=>{
await page.goto("https://www.google.com/")
let many=await page.locator("a").allTextContents()
console.log(many)
})

//approach 3 to know the specific links length and number of links
test("one link",async({page})=>{
await page.goto("https://www.google.com")
let link=await page.locator("#SIvCob a").allTextContents()
console.log(link.length)
console.log(link)
})

//approach 4 to know the first link
test("particular link",async({page})=>{
await page.goto("https://www.google.com")
let specificlink=await page.locator("#SIvCob a").first().textContent()
console.log(specificlink)

//approach 5 to know the middle links  
 let link2=await page.locator("#SIvCob a").nth(3).textContent()
console.log(link2)
})

//approach 5 to know the dropdowns

test("dropdown",async({page})=>{
await page.goto("https://demo.automationtesting.in/Register.html")


 await page.selectOption("#Skills",{value:"Adobe Photoshop"})

await  page.waitForTimeout(2000)


await page.selectOption("#Skills",{label:"Adobe InDesign"})

await page.selectOption("#Skills",{index:74})



})

// approach 6 practice dropdown
test.only("dropdown1",async({page})=>{
await page.goto('https://www.automationtesting.co.uk/dropdown.html')
await page.selectOption("#cars",{value:"honda"})
await page.waitForTimeout(3000)

})
