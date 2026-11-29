import test, { Locator, Page } from "@playwright/test"

test ('multiple window handle',async({browser})=>{
let context = await browser.newContext();
let page = await context.newPage();
await page.goto("https://orangehrm.com/book-a-free-demo");
// page.getByRole('link',{name : 'About Us'})

let [childWindowpage] = await Promise.all([
    context.waitForEvent('page'), //start listening the page event in the browser
    page.getByRole('link',{name : 'About Us'}).click() //this will click on the link 
]) ;

await childWindowpage.waitForLoadState (); //waiting for childpage to load  

let allpages = context.pages ();
console.log("number of all pages : ",allpages.length);

//when both the pages are avaliable on the browser we select child page variable 
await childWindowpage.bringToFront();
console.log("the child window title : ",await childWindowpage.title());

await childWindowpage.close() // close child window 

await page.bringToFront(); //bring parent window on focus 
console.log("Parent window title : ",await page.title());

await page.pause(); 

});

//start .
//maintain locator.
//maintain blank array in b.
//Wait for event maintain the array(a) for same and click on the desired link(Promise.all)
//use the array "a".waitforloadState
//push the a in the blank array
//print the pages count in the console (.length)
//create for loop (in the loop-ask b variable to get the title and close)
//print the title of parent and print the pages length

test ('multi tab data',async({browser})=>{
    let contex = await browser.newContext();
    let page = await contex.newPage();

    await page.goto("https://orangehrm.com/book-a-free-demo");

    let links1 : Locator [] = [
        page.getByRole('link',{name : 'About Us'}),
        page.getByRole('link',{name : 'Become a Partner'}),
        page.getByRole('link',{name : 'Contact Us'}),
        page.getByRole('link',{name : 'Careers'})
    ]

    let tabs : Page [] = [] ;

    for(let lin of links1){
        let [newTab] = await Promise.all([
        contex.waitForEvent("page"),
        lin.click()
    ])  
        await newTab.waitForLoadState();
        tabs.push(newTab);
}

console.log("total pages running : ",tabs.length);

for (let w=0; w<tabs.length ; w++) {
    let ab = tabs[w];
    await ab.bringToFront();
    console.log(await ab.title());
    await ab.waitForTimeout(2000)
    await ab.close();
}

await page.bringToFront ();
console.log("parent page title :",page.title());
console.log("Remaning pages count : ",contex.pages().length);


})

