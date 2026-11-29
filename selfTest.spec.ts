import test, { Browser, chromium, Page } from "@playwright/test";

test ('restful Booker',async ({})=>{
    let browser : Browser = await chromium.launch ({channel :'chrome'})
    let page : Page = await browser.newPage ();
    await page.goto ('https://google.com'); //enter the url
    await page.waitForTimeout(2000); 
    let Title : string =  await page.title()
    console.log(Title); //get the title
    // let Url : string =  page.url() //get url
    // console.log(Url);
    // await page.waitForTimeout (3000);
    // await page.pause();

});

test ('',({})=>{})

