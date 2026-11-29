import {test,Locator} from "@playwright/test";

test ('all link elements',async ({page})=> {
await page.goto ("https://www.bikewale.com/");
let linkVal : Locator [] = await page.locator ("a[href]").all ();
await page.waitForTimeout (3000) ;
let  countLink = linkVal.length;
console.log(countLink);
//219 

for (let e of linkVal ) {
    let  textVal = await e.innerText ()
    let linkData =  await e.getAttribute ('href')
    console.log(textVal, ':' ,linkData);
}

}) ;

test ('img value',async({page})=>{
await page.goto('https://www.bikewale.com/');
let imgVal : Locator [] = await page.locator ("//img").all ();
let countImg = imgVal.length;
console.log(countImg);

//alt | src 
for(let f of imgVal) {
let altVal = await f.getAttribute ('alt');
let srcVal = await f.getAttribute ('src');

console.log(altVal,':',srcVal);
}
})