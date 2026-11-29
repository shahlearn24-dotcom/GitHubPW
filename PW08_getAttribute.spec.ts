import test from "@playwright/test";

test ('get attribute',async ({page})=> {
await page.goto ("https://naveenautomationlabs.com/opencart/index.php?route=common/home");
let atriVal = await page.locator ("//img[@title='naveenopencart']").getAttribute ('src');
console.log(atriVal);

}) ;