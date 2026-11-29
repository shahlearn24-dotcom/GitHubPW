import { test, expect, Page, chromium, Browser } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test ('contact-list',async ({page})=>{
await page.goto('https://thinking-tester-contact-list.herokuapp.com/');
let titleDetail : string = await page.title ();
console.log(titleDetail);
let Url : string = page.url();
console.log(Url);
})

// here browser wil help us to create multiple instance
test ('browser test',async ({browser})=>{
let page : Page = await browser.newPage () ;
await page.goto('https://thinking-tester-contact-list.herokuapp.com/');
let titleDetail : string = await page.title ();
console.log(titleDetail);
let Url : string = page.url();
console.log(Url);
})

test ('justlaunchGoogle',async ({})=>{
let browser : Browser =  await chromium.launch({channel : 'chrome',headless :false });
let page : Page =  await browser.newPage();
await page.goto ('https://www.google.com/');
let Title : string = await page.title () ;
  console.log(Title);
})  