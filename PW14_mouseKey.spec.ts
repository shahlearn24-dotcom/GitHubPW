import test from "@playwright/test"

test ('rightClick',async({page})=>{
    await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html");
    await page.locator("span.context-menu-one").click({button:'right'}); //in the form of object provide buttonRight
    await page.getByText("Copy",{exact :true}).click()

    await page.pause() ;

})

test('menu hover',async({page})=>{
    await page.goto("https://www.spicejet.com/");
    await page.getByText("Travel Policies").hover();
    await page.getByText("Passenger Rights").waitFor({state :'visible'});
    await page.getByText("Passenger Rights").click() ;

    await page.pause() ;

})

test ('menu and submenu',async({page})=>{
    await page.goto("https://www.bigbasket.com/")
    await page.waitForTimeout(2000);

    await page.getByText("Category").nth(1).click()
    await page.getByRole('link',{name : 'Electronics'}).nth(1).hover() ;
    await page.getByRole('link',{name : 'Audio devices'}).nth(1).hover() ;
    await page.getByRole('link',{name : 'Earbuds'}).nth(1).click() ;

    await page.pause() ;

})

test('drag element',async({page})=>{
    await page.goto("https://jqueryui.com/resources/demos/droppable/default.html")
    let source = page.getByText("Drag me to my target");
    let target = page.locator("div#droppable")

    await source.dragTo(target) ;

    await page.pause () ;

})

test('press enter',async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
    let searchField = page.getByRole('textbox',{name:'Search'});
    await searchField.fill("macbook");
    await searchField.press('Enter');

    await page.pause()

})

test('Accessibility form test using Tab',async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    let firstName = page.getByRole('textbox',{name:'First Name'})
    await firstName.fill("Amol Sir");

    await page.keyboard.press('Tab');
    await page.keyboard.type("Gurav Sir");

    await page.keyboard.press('Tab');
    await page.keyboard.type("Gurav@gmail.com");

    await page.keyboard.press('Tab');
    await page.keyboard.type("8657891111");

    await page.keyboard.press('Tab');
    await page.keyboard.type("Amol@111999");

    await page.keyboard.press('Tab');
    await page.keyboard.type("Amol@111999");

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');

    await page.keyboard.press('Space');

    await page.keyboard.press('Enter');


    
    await page.pause() ;

})