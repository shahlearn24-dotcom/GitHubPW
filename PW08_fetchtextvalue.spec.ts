import test from "@playwright/test";

test ('fetchtextvalue',async ({page})=>{

await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=common/home', { waitUntil: 'load' });
await page.locator ("//input[@placeholder='Search']").fill('DSLR CAMERA');

let  texVal = await page.locator ("//input[@placeholder='Search']").inputValue ();
console.log(texVal);

});