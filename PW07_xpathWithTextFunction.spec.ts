import test from "@playwright/test";

test ('with text function',async ({page})=>{
    await page.goto ('https://thinking-tester-contact-list.herokuapp.com/')
    await page.locator ("//h1[text()='restful-booker']").highlight ();
    await page.waitForTimeout (3000) ;
    await page.locator ("//h1[text()='Auth - CreateToken']").highlight () ;
    await page.waitForTimeout (3000) ;

    //contains () with text () :
    page.locator ("")

})