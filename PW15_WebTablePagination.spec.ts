import test from "@playwright/test"

// test ('webtable pagination',async({page})=>{
// await page.goto("https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html");

// while (true){
//     let UserPresent = await page.getByRole('cell',{name:'AmolSir'}).first().isVisible();
    
//     if (UserPresent) {
//         await page.locator('#dataTable tr').filter({ hasText: 'AmolSir' })
//         .locator('input[type="checkbox"]').check();

//         console.log("BREAKING!!");
//         break ;
//     }

//     else {
//         //element is not present in the first page .
//         //click on next icon .
//         console.log("NEXT PAGE!!");

//         let nextEle = page.getByRole('button',{name : "›"})
//         await nextEle.click();

//         let isDisabled = await nextEle.isDisabled();
//         if(isDisabled) {
//             console.log("Pagenation is over!!");
//             break;
//         }

//     }
// }
//     await page.pause()
// })

test('add values',async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html");
    let user = page.getByRole('textbox',{name:'Username'});
    user.fill("Amol Gurav");
    user.press('Tab');

    await page.keyboard.type("ag@gmail.com") ;
    await page.keyboard.press('Tab') ;

    await page.keyboard.type("HDFC BANK") ;
    await page.keyboard.press('Tab') ;

    await page.keyboard.type("BANGALORE") ;
    await page.keyboard.press('Tab') ;

    await page.keyboard.press('Enter') ;

    await page.waitForTimeout(3000) ;

    //===============================2

    let user2 = page.getByRole('textbox',{name:'Username'});
    user2.fill("Sachin Ghoswami");
    user2.press('Tab');

    await page.keyboard.type("sg@gmail.com") ;
    await page.keyboard.press('Tab') ;

    await page.keyboard.type("Axis BANK") ;
    await page.keyboard.press('Tab') ;

    await page.keyboard.type("Pune") ;
    await page.keyboard.press('Tab') ;

    await page.keyboard.press('Enter') ;

    //==============================3

    let user3 = page.getByRole('textbox',{name:'Username'});
    user3.fill("Kadam");
    user3.press('Tab');

    await page.keyboard.type("kadam123@gmail.com") ;
    await page.keyboard.press('Tab') ;

    await page.keyboard.type("SBI BANK") ;
    await page.keyboard.press('Tab') ;

    await page.keyboard.type("HYDERABAD") ;
    await page.keyboard.press('Tab') ;

    await page.keyboard.press('Enter') ;

//==============================4

let user4 = page.getByRole('textbox',{name:'Username'});
    user4.fill("Sameer Choughule");
    user4.press('Tab');

    await page.keyboard.type("sg@gmail.com") ;
    await page.keyboard.press('Tab') ;

    await page.keyboard.type("PUNJAB NATIONAL BANK") ;
    await page.keyboard.press('Tab') ;

    await page.keyboard.type("NOIDA") ;
    await page.keyboard.press('Tab') ;

    await page.keyboard.press('Enter') ;

    //=================================5

    let user5 = page.getByRole('textbox',{name:'Username'});
    user5.fill("Prasad Khandekar");
    user5.press('Tab');

    await page.keyboard.type("pk@gmail.com") ;
    await page.keyboard.press('Tab') ;

    await page.keyboard.type("IDBI BANK") ;
    await page.keyboard.press('Tab') ;

    await page.keyboard.type("Delhi") ;
    await page.keyboard.press('Tab') ;

    await page.keyboard.press('Enter') ;
    
//==========================================find element==

while(true){
        let Desirelocator = await page.locator("tbody#tableBody tr")
                        .filter({hasText :"Prasad Khandekar"}).first().isVisible();

                        await page.waitForTimeout(500) ;
    if(Desirelocator) {
        await page.locator("tbody#tableBody tr")
                        .filter({hasText :"Prasad Khandekar"}).first()
                                .locator("input[type='checkbox']").check() ;
                                break ;
    }
    else {
        let nextButton = page.getByRole('button',{name : '›'}) ;
        await page.waitForTimeout(1000) ;
        await nextButton.click() ;    

        let isDisabled = await nextButton.isDisabled()
        if (isDisabled) {
            console.log("Pagination is over");
            break ;
        } 
    }
    }

    await page.pause()

})

// test('find element',async({page})=>{
//     await page.goto("https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html")

//     while(true){
//         let Desirelocator = await page.locator("tbody#tableBody tr")
//                         .filter({hasText :"Prasad Khandekar"}).first().isVisible();

//                         await page.waitForTimeout(500) ;
//     if(Desirelocator) {
//         await page.locator("tbody#tableBody tr")
//                         .filter({hasText :"Prasad Khandekar"}).first()
//                                 .locator("input[type='checkbox']").check() ;
//                                 break ;
//     }
//     else {
//         let nextButton = page.getByRole('button',{name : '›'}) ;
//         await page.waitForTimeout(1000) ;
//         await nextButton.click() ;    

//         let isDisabled = await nextButton.isDisabled()
//         if (isDisabled) {
//             console.log("Pagination is over");
//             break ;
//         } 
//     }
//     }
// })

test('multiple selection test pagination',async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html");
    while(true){
        
        let allUserChecks= await page.locator('#dataTable tr').filter({ hasText: 'john_doe' })
        .locator('input[type="checkbox"]').all()
        if (allUserChecks.length > 0) {
            for(let e of allUserChecks) {
                e.check() ;
            }
        }
        let nextButton = page.getByRole('button',{name : '›'}) ;
        await page.waitForTimeout(1000) ;
        await nextButton.click() ;

        let EleisDisabled = await nextButton.isDisabled()
        if (EleisDisabled) {
            console.log("PAGINATION IS OVER");
            break ;
        }
}
    
})