import test from "@playwright/test";


test ('radio and checkbox test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register')
    await page.getByRole('radio',{name :'Yes'}).click();
    await page.waitForTimeout(2000);
    await page.getByRole('radio',{name :'No'}).click();
    page.waitForTimeout(2000);
    await page.getByRole ('checkbox').click();

    await page.pause ();

})

test ('checkbox1 test',async({page})=> {
await page.goto ('https://testing.qaautomationlabs.com/checkbox.php');
await page.waitForTimeout(4000);
await page.getByRole ('checkbox',{name : 'Check me!'}).click();
await page.waitForTimeout (4000) ;
await page.getByText('Radio Button', { exact: true }).first().click ();
await page.waitForTimeout (1000) ;
await page.getByTestId ('radio-combo-gender-male').click ();
await page.waitForTimeout (2000) ;
await page.getByRole ('radio',{name : '35+'}).click ();
await page.waitForTimeout (2000) ;


})