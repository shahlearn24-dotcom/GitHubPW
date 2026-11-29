import test from "@playwright/test";

test('select drop down value test', async ({ page }) => {
    await page.goto('https://orangehrm.com/contact-sales'); //enter the url

    await page.waitForTimeout(3000);

    // let currentVal = await page.getByRole('combobox', { name: 'Country' }).inputValue();
    // console.log(currentVal);


    await page.getByRole('combobox', { name: 'Country' }).selectOption('India');//direct dropdown vlaue
    await page.waitForTimeout(3000);


    await page.getByRole('combobox', { name: 'Country' }).selectOption({ label: 'Andorra' }); //visible text

    await page.waitForTimeout(3000);

    await page.getByRole('combobox', { name: 'Country' }).selectOption({ value: 'Argentina' }); //value attribute

    await page.waitForTimeout(3000);

    await page.getByRole('combobox', { name: 'Country' }).selectOption({ index: 10 }); //index number

})

test ('multi Select',async({page})=>{
await  page.goto ("https://selenium08.blogspot.com/2019/11/dropdown.html")
await page.locator("select[name='Month']").selectOption(["February","January","March"]);

await page.waitForTimeout (4000) ;

})
