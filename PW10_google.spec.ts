import test from "@playwright/test";

test('google search',async({page})=>{

await page.goto("https://google.com")
await page.getByRole("combobox",{name:'Search'}).fill("naveen automation");
await page.locator("div.wM6W7d").filter({hasText : 'naveen automation lab github'}).click ();

await page.waitForTimeout(4000) ;

})

test ('amazon search',async({page})=>{
await page.goto("https://www.amazon.in")
await page.getByRole('searchbox',{name : 'Search Amazon.in'}).fill ("milton thermosteel");
await page.locator("span.s-heavy").filter({hasText : ' water bottle 2+ litre'}).click ();

await page.waitForTimeout (4000);

});