import test, { expect } from "@playwright/test";

test ('expect assertions test',async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register")
    expect(page.url()).toContain("route=account/register") ;

    let header = page.getByRole('heading',{name:"Register Account"})
    await expect(header).toBeVisible();
    await expect(header).toHaveText("Register Account")

    await expect(page.locator("aside#column-right a")).toHaveCount(13)

    await page.goto("https://naveenautomationlabs.com/opencart/ui/data-testid-page.html")
    await expect(page.locator("select.form-input option")).toHaveCount(6) ;

    await page.getByTestId ("country-select").selectOption("India") ;
    await expect(page.getByTestId ("country-select")).toHaveValue("in") ;


    await page.pause() ;

})

test('expect assertions for element state test',async({page})=>{
await page.goto("https://naveenautomationlabs.com/opencart/ui/elementstate.html");

await page.waitForTimeout(500) ;

await expect (page.locator("button#register-btn")).toBeDisabled({timeout : 10000});

await expect (page.locator("input#firstname")).toBeEmpty()
await expect (page.locator("input#email")).toBeEmpty()

await expect(page.locator("input#email")).toBeEmpty();
await expect(page.locator("input#phone")).toBeEmpty();
await expect(page.locator("input[name='username']")).toHaveValue("user_2026");
await expect(page.locator("input#password")).toBeEmpty();

await page.pause ()
})