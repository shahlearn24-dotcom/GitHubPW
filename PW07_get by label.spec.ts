import test from "@playwright/test"

test ('get by label',async({page})=>{
await page.goto ('https://naveenautomationlabs.com/opencart/index.php?route=account/register')
await page.getByLabel ('first name').fill ('AMOL SIR')
await page.waitForTimeout (3000) ;

})