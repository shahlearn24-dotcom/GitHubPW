import {test,Locator} from "@playwright/test";

test ('webtable col click test',async({page})=>{
    await page.goto ('https://qavbox.github.io/demo/webtable/');
    await page.locator("#table01").locator("tr").filter({hasText : 'Performance'})
.getByRole('checkbox').click();

    await page.waitForTimeout (4000);

})


// locator("#table02").locator("tr")
//   .filter({hasText:'Senior Javascript Developer'}).locator('td')
// .nth(4)

test ('capture Date From table',async({page})=>{
await page.goto('https://qavbox.github.io/demo/webtable/');
let StartDate = await page.locator("#table02").locator("tr")
            .filter({hasText:'Senior Javascript Developer'}).locator('td')
.nth(4).innerText ();
console.log(StartDate);
await page.waitForTimeout (2000) ;

})

//cricInfo 

test ('fetch cric info data',async({page})=>{
await page.goto('https://www.cricinfo.com/series/zimbabwe-women-in-india-2026-27-1535648/india-women-vs-zimbabwe-women-2nd-odi-1535656/full-scorecard');
let textData = await page.locator('.ci-scorecard-table').locator('tr')
.filter({hasText:'Richa Ghosh'}).nth(0).locator('td').locator('span').nth(3).innerText ();
console.log(textData);

await page.waitForTimeout (3000) ;

})

//cric homework 

// locator('.ci-scorecard-table').last()
//   .locator('tr').filter({hasText:'Olinder Chare'})
//   .locator('td')

test ('capture runs',async({page})=>{
await page.goto('https://www.cricinfo.com/series/zimbabwe-women-in-india-2026-27-1535648/india-women-vs-zimbabwe-women-2nd-odi-1535656/full-scorecard');
await page.waitForTimeout (4000);

let textCard = await page.locator('.ci-scorecard-table').last().locator('tr').filter({hasText:'Olinder Chare'})
.locator('td').allInnerTexts();
console.log(textCard);

for(let q21=0; q21<=textCard.length-1; q21++)
    if (q21>=2) {
console.log(textCard[q21]); }
});

//footer 

test ('footer iterate',async({page})=>{
    await page.goto ('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
let footerLink : Locator []= await page.locator("//footer/div//a").all ();
console.log(footerLink);

for (let u of footerLink) {
let footerText = (await u.innerText()).trim()
console.log(footerText);
if (footerText === 'Contact Us') {
    u.click();
    break ;
}
} 
await page.waitForTimeout (3000);
})

//w3school 
test('W3 table extract',async({page})=>{
await page.goto('https://www.w3schools.com/html/html_tables.asp')
let tableData = page.locator("table").first()
.locator("tr").allInnerTexts()
await page.waitForTimeout (4000) ;
console.log(tableData);

})