import test from "@playwright/test";

test ('single value',async ({page})=>{
await page.goto('https://thinking-tester-contact-list.herokuapp.com/');
await page.locator ("//input[@id ='email']").fill('Kristin_c@gmail.in');
await page.waitForTimeout(3000) ;
await page.locator ("//input[@id ='password']").fill("Cool#1234") ;
await page.waitForTimeout (3000) ;
await page.locator ("//button[@id='submit']").click ();
await page.waitForTimeout (4000) ;

})