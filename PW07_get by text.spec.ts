import test from "@playwright/test";

test ('get by text',async ({page})=>{
await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
await page.getByText('Account',{exact : true}).last().click ();
await page.waitForTimeout (3000) ;

}) ;