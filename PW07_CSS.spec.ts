import test from "@playwright/test";

test('css locator',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    // FOR ID - '#idname'
    await page.locator("#input-password").fill('AMOLsIR#123');
    //for class - ".classname"
    await page.locator('.form-control').highlight ();
    await page.waitForTimeout (3000) ;
    //for other locators -name (single attribute)
    await page.locator("input[name='lastname']").fill ('Gurav')
    //for other locators -(multiple attribute)
    await page.locator ("input[type='email'][name='email']").fill ('abc123@gmail.com');
    await page.waitForTimeout (3000) ;

})