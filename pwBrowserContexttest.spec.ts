import test from "@playwright/test";

test ('chatbox',async({browser})=>{

    let exe1 = await browser.newContext ();
    let exe2 = await browser.newContext ();

    let page1 = await exe1.newPage();
    let page2 = await exe2.newPage();
    
    await page1.goto ("http://localhost:3000/")
    await page2.goto ("http://localhost:3000/")

    await page1.getByRole('textbox',{name:'Enter username'}).fill ('Amol113');
    await page2.getByRole('textbox',{name:'Enter username'}).fill ('Akash113');
 

    await page1.getByRole('button',{name:'Join Chat'}).click();
    await page2.getByRole('button',{name:'Join Chat'}).click();

    await page1.getByRole('textbox',{name:'Type a message...'}).fill('Hi how r you ?');
    await page2.getByRole('textbox',{name:'Type a message...'}).fill('I am fine .What abt you');

    await page1.getByRole('button',{name:'Send'}).click();
    await page2.getByRole('button',{name:'Send'}).click();

    await page1.getByRole('textbox',{name:'Type a message...'}).fill('Comming for a Tea break today ');
    await page1.getByRole('textbox',{name:'Type a message...'}).fill('Yes ! at sharp 10 am ');

    await page1.getByRole('button',{name:'Send'}).click();
    await page2.getByRole('button',{name:'Send'}).click();

})