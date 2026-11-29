import test from "@playwright/test";

test('psuedo class',async ({page})=>{
await page.goto('https://testing.qaautomationlabs.com/form.php')
//has-text (works as includes | contains )
await page.locator ('input:has-text("First Name:")').highlight ();
await page.waitForTimeout(3000);

//text is used for exact matching : 
await page.locator ('h1:text-is ("Input form validations Demo")').highlight();
await page.waitForTimeout (4000) ;

})