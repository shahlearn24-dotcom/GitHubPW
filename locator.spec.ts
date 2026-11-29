import test from "@playwright/test"


test('Fill Reg',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login')
    page.getByRole ('link',{name :'Register'}).click ();
    await page.waitForTimeout (4000);
    await page.getByRole ('textbox',{name :'First Name'}).fill ('Aamol');
    await page.waitForTimeout (1000);
    await page.getByRole ('textbox',{name :'Last Name'}).fill ('Gurav');
    await page.waitForTimeout (1000);
    await page.getByRole ('textbox',{name :'E-Mail'}).fill ('aamol1000@gmail.com');
    await page.waitForTimeout (1000);
    await page.getByRole ('textbox',{name :'Telephone'}).fill ('8000907060');
    await page.waitForTimeout (1000);
    // await page.getByRole ('textbox',{name :'Password'}).first().fill ('A8mol@123');
    await page.getByRole('textbox',{name :'* Password',exact :true}).fill('qwqwqw')
    await page.waitForTimeout (1000);
    await page.getByRole ('textbox',{name :'Password'}).last().fill ('A8mol@123');
    await page.waitForTimeout (1000);
    await page.getByRole ('radio',{name :'No'}).click ();
    await page.waitForTimeout (1000);
    await page.getByRole ('checkbox').click ();
    await page.getByRole ('checkbox',{name :'Checkbox 3 (+$36.00)'}).click()
    await page.getByRole('textbox',{name : '* Date',exact : true}).fill('1992-04-23') ;
    await page.pause ();
    

})
test ('test literal',async ({page})=>{
    page.goto ('https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=42')
    let address = 
        `101,chatak ho so a1/405,
Mahatma Ghandhi road,
Chaturshingi ,
Pune ,Maharashtra -100000 .`;
    await page.waitForTimeout (4000) ;
    await page.getByRole ('textbox',{name : '* Textarea'}).fill (address)
    page.waitForTimeout (3000) ;
    await page.getByRole ('textbox',{name : '* Time'}).highlight();
    await page.waitForTimeout (3000);
    
})