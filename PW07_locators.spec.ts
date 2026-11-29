import test from "@playwright/test";

test ('locators test',async({page})=>{
await page.goto ('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    // xpath -
    await page.locator("//input[@id='input-firstname' and @name='firstname']").fill('AMOL SIR');
    await page.waitForTimeout(3000);
    // xpath -text() :
    let header = await page.locator("//h1[text()='Register Account']").textContent();
    console.log(header);
    await page.waitForTimeout(3000);

    //xpath -contains (): 
    
    await page.locator("//input[contains(@id,'input-telephone')]").fill('AKASH')
    page.waitForTimeout (3000) ;

})