import { chromium } from "playwright"
import assert from "node:assert/strict"
const url = new URL(process.env.PUBLIC_URL)
assert.equal(url.protocol,"https:")
const browser=await chromium.launch({channel:"chrome"})
try{
const page=await browser.newPage({viewport:{width:390,height:844}})
const res=await page.goto(url.href)
assert.equal(res.status(),200)
await page.getByRole("heading",{name:"MedicinGuiden",exact:true}).waitFor()
await page.locator(".getApp a").click()
await page.getByRole("heading",{name:"Installera appen"}).waitFor()
await page.reload()
await page.getByRole("heading",{name:"iPhone och iPad"}).waitFor()
await page.goto(url.href)
await page.getByRole("heading",{name:"BMI",exact:true}).click()
await page.waitForURL("**/#/bmi")
await page.reload()
await page.locator("#field0").fill("81")
await page.locator("#field1").fill("180")
await page.locator(".summary").getByText("25 kg/m²",{exact:true}).waitFor()
console.log("Anonym kontroll godkänd",url.href)
}catch(err){console.error("::error::"+err.message.split("\n")[0]);throw err}finally{await browser.close()}
