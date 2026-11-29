import test, { Locator } from "@playwright/test";

test ('allEle Text',async ({page})=>{
await page.goto('https://www.bikewale.com/');
let InnerTextVal : string [] = await page.locator ('//a[@href]').allInnerTexts ();
let countEleText = InnerTextVal.length;
console.log(countEleText);
console.log(InnerTextVal);

});

test ('iterate links and click with break',async ({page})=>{
await page.goto ('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
let linkMenu : Locator[]  = await page.locator ("//a[@class ='list-group-item']").all();

for(let r of linkMenu) {
    console.log(r);
    let linktext  = (await r.innerText ()).trim() ;
    if (linktext ==='Forgotten Password') {
        await r.click ();
    break ;
}
await page.waitForTimeout (3000);
}
});

//iterate footer : 

test ('iterate footer and click',async({page})=>{
    await page.goto ('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await page.waitForTimeout (3000);
    let  allFooterEle  = page.locator("//footer//div[@class='row' and //a[@href]]");
    console.log(allFooterEle);

    await page.waitForTimeout (3000);

})