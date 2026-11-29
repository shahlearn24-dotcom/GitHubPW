import {test} from "@playwright/test"

test ('login test Storage stage',async({browser})=>{
let page3 = await browser.newPage();
await page3.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
await page3.getByRole('textbox',{name : 'E-Mail Address'}).fill('amol900@gmail.in');
await page3.getByRole('textbox',{name : 'Password'}).fill('QK@123');
await page3.getByRole('button',{name : 'Login'}).click();


await page3.waitForTimeout (3000);

await page3.waitForSelector("//img[@title='naveenopencart']")
await page3.context().storageState({path : 'StorageStage.json'}) ;


})