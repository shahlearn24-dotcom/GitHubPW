import test from "@playwright/test"

test ("full page screenshot",async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    // page.screenshot({path :"Screenshot/RegisterPage.png",fullPage : true});
    // page.screenshot({path:"Screenshot/registerv1.png"}) //only visible area

    //Screenshot for particular model :
    await page.locator("div.container").nth(1)
                                .screenshot({path:"Screenshot/header.png"});
})

test ('ss with options',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    // await page.screenshot({path:"Screenshot/options.png",
    //             // fullPage :true,
    //             // type :"png",
    //             // //quality:80,
    //             // omitBackground :true,
    //             // clip :{x:0,y:0,width:500,height:300} });
    await page.pause(); //correct code 
})

test('attach ss to html report',async({page},testInfo)=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    let screenshot = await page.screenshot({fullPage :true});
        test.info().attach("Screenshot/html report.png"),{
            body :screenshot,
            contentType : "image/png"
        }

        //attach custom logs(mention text data will be displayed in the html report ) :
        await testInfo.attach("registerlog",{
            body :"User:Naveen,Cart: 3 items,Total price : $1000",
            contentType:"text/plain"
        });
})


