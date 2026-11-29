import test from "@playwright/test"

test('web pagination with single selection date',async({page})=>{
await page.goto("http://seleniumpractise.blogspot.com/2016/08/how-to-handle-calendar-in-selenium.html");
await page.locator("input#datepicker").click ();

let CurrentMonth = await page.locator("span.ui-datepicker-month").textContent();
let CurrentYear = await page.locator("span.ui-datepicker-year").textContent();
// console.log(`${CurrentMonth } ${CurrentYear}`);

let CurrentMonthYear = `${CurrentMonth?.trim()} ${CurrentYear?.trim()}`

let expectedMonthYear = "December 2026" ;

while (true){
    if (CurrentMonthYear === expectedMonthYear) {
        await page.waitForTimeout(500) ;
        await page.getByRole('link',{name :'20',exact: true}).click ()

        break ;
    }
    else {
        await page.locator("//span[text()='Next']").click ();
        CurrentMonth = await page.locator("span.ui-datepicker-month").textContent();
        CurrentYear = await page.locator("span.ui-datepicker-year").textContent();

        CurrentMonthYear = `${CurrentMonth?.trim()} ${CurrentYear?.trim()}`
        console.log(CurrentMonth,CurrentYear);
    }
}

await page.pause()

})
