import test, { Page } from "@playwright/test";

test ('multi dropDown',async({page})=>{
await page.goto ("https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/");
await page.locator("input#justAnInputBox").click();
await page.locator("span.comboTreeItemTitle").filter({hasText :'choice 5'}).first().click();

await page.waitForTimeout(3000) ;

})


async function selectChoice (page : Page ,choices : string []) : Promise <void> {

    for(let ch of choices) {
    await page.locator("input#justAnInputBox").click();
    await page.locator("span.comboTreeItemTitle").filter({hasText :`${ch}`}).first().click();

    }
}

test ('select dropDown using function',async({page})=>{
await page.goto("https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/")
selectChoice(page,['choice 5', 'choice 4', 'choice 6 2 2'])

await page.pause();

});

test ('selectAll Drop',async ({page})=>{
await page.goto("https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/");
await page.locator("input#justAnInputBox").click();

let a : number  = 1 ;
if (a<=14) {
await page.locator("span.comboTreeItemTitle").first().click();
a++;
}
await page.pause () ;

})



// function select (page : Page) :void {

//     let dropDownLocator = "input#justAnInputBox" ;

//     await page.locator(dropDownLocator).click();
//     await page.locator("span.comboTreeItemTitle").filter({hasText :`${ch}`}).first().click();

// }
