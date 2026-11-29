
import test from "@playwright/test"

test ('Shadow Heading',async({page})=>{
await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
let headerText = await page.getByRole('heading',{level : 1}).innerText ();
console.log(headerText);

})

test ('click button',async({page})=>{
await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
await page.locator("button#shadow-btn").click();

await page.waitForTimeout (4000);

})
test ('fill form 2nd',async({page})=>{
await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
await page.getByRole('textbox',{name:'Username'}).fill("Amol Automation")
await page.getByRole('textbox',{name:'Email'}).fill("amol123@gmail.com")
await page.getByRole('textbox',{name:'Bio'}).fill("Amol AutomationAmol AutomationAmol AutomationAmol Automation,Amol AutomationAmol AutomationAmol AutomationAmol Automation")
await page.getByRole('button',{name:'Submit'}).click() ;

await page.waitForTimeout(4000);

})

test('Two-Level Nested Shadow DOM',async({page})=>{
await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
await page.locator("input#inner-input").fill("Amol @TESTING ") ;

await page.waitForTimeout (4000);

})

test ('Three-Level Deep Shadow DOM',async({page})=>{
await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
await page.locator("button#deep-btn").click();

await page.waitForTimeout(4000);

})

test ('Shadow DOM with Slots',async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
    await page.locator("button#slotted-action-btn").click();

    await page.waitForTimeout (4000) ;

})

// test ('Closed Shadow DOM',async({page})=>{
//     await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
//     await page.locator ("input#closed-input").fill("AmolGGURAV")

//     await page.waitForTimeout (4000) ;

// })

test ('Shadow DOM Todo List',async({page})=>{
await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
await page.getByRole('checkbox',{name :"Write Playwright tests"}).click();

await page.waitForTimeout(4000);

})

test ('Nested Shadow Dropdown',async({page})=>{
await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
await page.locator("select#framework-select").selectOption ("cypress")

await page.waitForTimeout(4000);

})