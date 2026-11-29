
import test, { Locator, Page } from "@playwright/test"

test('click on4 links',async({browser})=>{
    let context1 = await browser.newContext(); //newWork
    let page = await context1.newPage();  //create new page
    await page.goto("https://orangehrm.com/book-a-free-demo"); //open url

    //collect all the links : 
    let links : Locator [] = [
        page.getByRole('link',{name : 'About Us'}),
        page.getByRole('link',{name : 'Contact Us'}),
        page.getByRole('link',{name : 'Become a Partner'}),
        page.getByRole('link',{name : 'Press Releases'})
    ]

    let childWindowPag : Page [] = []; //MAINTAIN A BLANK ARRAY

    // On Parent window click element stated in links

    for(let link of links) {
        let [childWindow] = await Promise.all([
            context1.waitForEvent('page'),
            link.click()
        ]) 
        await childWindow.waitForLoadState (); // wait for the link clicked 
        childWindowPag.push(childWindow); // maintain child data in the blank array 
    }

    console.log("total pages : ",context1.pages().length); //5 

    //Go to each and every child window and get the title , close it 

    for (let i=0 ;i<childWindowPag.length;i++) {
        let  child = childWindowPag[i] ;
        await child.bringToFront ();
        console.log(await child.title());
        await child.waitForTimeout(1000) ;
        child.close ();
    }

    //back to parent window : only 1 tab is left 
    await page.bringToFront ();
    console.log("parent page title : ",await page.title());
    console.log("Remaining pages: ",context1.pages().length);
    
})

