import test from "@playwright/test";

test ('multi test',async({page})=>{
    await page.goto('https://thinking-tester-contact-list.herokuapp.com/');
    await page.locator ("//input[@id='email' and @placeholder='Email']").fill ('Kristin_c@gmail.in')
    await page.locator ("//input[@id='password' and @placeholder='Password']").fill ('Cool#1234')
    await page.locator ("//button[@id='submit' and text()='Submit']").click () ;
    await page.waitForTimeout (4000) ;

    
})