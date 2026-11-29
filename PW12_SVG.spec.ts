import test from "@playwright/test"

test ('svg ele search',async({page})=>{
    await page.goto("https://www.flipkart.com/")
    // let frame1 = page.frameLocator("iframe[id*='map-instance']")
    await page.getByRole ('textbox',{name : 'Search for Products, Brands and More'}).fill("macbook")
    // await page.locator('svg[viewBox="0 0 16 16"]').click();
    await page.locator('//button [@type="submit"]//*[local-name()="svg"][@fill="none"]').click ()
    
    await page.pause()

})

test ('collect ids',async({page})=>{
    await page.goto("https://petdiseasealerts.org/forecast-map#/");
    await page.waitForTimeout(4000)

    //svg#map-svg g#regions g.region
    let frame1 = page.frameLocator("iframe[id*='map-instance']");
    let allRegions = await frame1.locator ("//*[local-name()='g' and @class ='region']")
                    .all();
    console.log("total num of regions : ", allRegions.length);

    for (let reg of allRegions){
        // await reg.hover() ;
        let box = await reg.boundingBox();
        let centerX = box!.x + box!.width ;
        let centerY = box!.y + box!.height ;
        await page.mouse.move(centerX,centerY);

        let regions = await reg.getAttribute("id");
        console.log(regions);

        await page.waitForTimeout(2000) ;
    }

})

test ('browserTest',async({page})=>{
await page.goto ("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
await page.evaluate(()=>{
console.log(document.URL);
console.log(document.title);

})

})