import test from "@playwright/test";

test ('back and forth',async({page})=>{
    await page.goto ("https://naveenautomationlabs.com/opencart/index.php?route=account/register")
    console.log(await page.title());
    await page.goto ("https://google.co.in/");

    await page.goBack ();
    console.log(await page.title());

    await page.goForward () ;
    console.log(await page.title());

    await page.goBack () ;
    console.log(await page.title());


})