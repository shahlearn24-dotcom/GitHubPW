import test from "@playwright/test";

test.use ({storageState:'storageState.json'}) //this is global feature and will be used for all TC .

test ('Open cart home page test',async ({page})=>{
await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/account')
await page.waitForTimeout (2000) ;
});