import test from "@playwright/test";

test ('get be placeholder',async ({page})=>{
await page.goto ('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
await page.getByPlaceholder('First Name').fill ('Amol G');
await page.waitForTimeout (3000) ;
await page.getByPlaceholder ('Password',{exact : true }).pressSequentially('Amol@1234567890',{delay : 3000});

})