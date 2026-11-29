import test from "@playwright/test"

test('img tag ',async ({page})=>{
    await page.goto ('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await page.getByAltText ('naveenopencart').highlight () ;
    await page.waitForTimeout (2000);

})