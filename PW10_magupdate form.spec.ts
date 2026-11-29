import test from "@playwright/test";

// export default defineConfig({
// timeout: 60000 });


test('fill the form',async({page})=>{
await page.goto ('https://www.magupdate.co.uk/magazine-subscription/phrr');
await page.getByRole ('radio',{name:"I do not wish to receive FREE copies of HR Magazine regularly."}).click()
await page.getByRole ('textbox',{name:"Title"}).first().fill("Amol Gurav");
await page.getByRole ('textbox',{name:"Initials"}).fill("AG");
await page.getByRole ('textbox',{name:"Forename"}).fill("AMOL");
await page.getByRole ('textbox',{name:"Surname"}).fill("GURAV");
await page.getByRole ('textbox',{name:"Internal Routing Code"}).fill("AG555");
await page.getByRole ('textbox',{name:"Direct Email"}).fill("amol.g555@gmail.com");
await page.getByRole ('textbox',{name:"Direct Telephone"}).fill("0204888899");
await page.getByRole ('textbox',{name:"Job Title"}).fill("STE");
await page.getByRole ('textbox',{name:"Company Name"}).fill("Capgemini");
await page.getByRole ('textbox',{name:"Address Line 1"}).fill("244 Capgemini,Talawde");
await page.getByRole ('textbox',{name:"Address Line 2"}).fill("Talawde road,PCMC");
await page.getByRole ('textbox',{name:"Address Line 3"}).fill("PUNE ,MAHARASHTRA");
await page.getByRole ('textbox',{name:"Town / City"}).fill("PUNE CITY");
await page.getByRole ('textbox',{name:"County / State"}).fill("MAHARASHTRA-411044");


await page.locator("select#Contact_CountryCode").selectOption({value :'AL'}) ;

await page.getByRole ('textbox',{name:"Postcode / Zipcode"}).fill("411044");
await page.getByRole ('textbox',{name:"Company Telephone Number"}).fill("020411555");
await page.getByRole ('textbox',{name:"Company Website"}).fill("https;//Capgemini.in");
await page.locator("select#Question-100034").selectOption ({value:'D'});

await page.getByRole ('checkbox',{name:"C2Z Factory services Unspecified"}).click ();

await page.locator("select#Question-758").selectOption({value:'HRJF-C'}); //What is your job function?
// await page.locator("input#Question-875").fill("");
await page.locator("select#Question-759").selectOption({value:'HRIND-L'}); //What industry/sector do you work in?
// await page.locator("input#Question-876").fill("");
await page.getByRole ('checkbox',{name : 'CSR (Corporate Social Responsibility)'}).click();
await page.getByRole ('checkbox',{name : 'Employee Benefits'}).click();
await page.getByRole ('checkbox',{name : 'Employee Engagement'}).click();
await page.getByRole ('checkbox',{name : 'Global Mobility'}).click();
await page.getByRole ('checkbox',{name : 'Health and Wellbeing'}).click();
await page.getByRole ('checkbox',{name : 'HR Technology (Software and Systems)'}).click();
await page.getByRole ('checkbox',{name : 'Internal Communications'}).click();
await page.getByRole ('checkbox',{name : 'Learning & Development'}).click();
await page.getByRole ('checkbox',{name : 'Legal Services'}).click();
await page.getByRole ('checkbox',{name : 'Performance Management'}).click();
await page.getByRole ('checkbox',{name : 'Remuneration and Reward Strategy'}).click();
await page.locator("input#Question-874").fill("7400");

await page.locator("select#Question-762").selectOption({value :'HRHRE-D'});
await page.locator("select#Question-763").selectOption({value :'HRBUD-E'});

await page.locator ("input#Question-639").fill("AA")

await page.waitForTimeout (3000);
// await page.locator("//div[@class='recaptcha-checkbox-borderAnimation' and @role = 'presentation']").click () ;
// await page.locator("//div[@class='recaptcha-checkbox-checkmark' and @role = 'presentation']").click () ;
// await page.locator("span#recaptcha-anchor").check ();
// await page.locator("recaptcha-checkbox-border").click () ;
await page.getByRole('checkbox', { name: 'I\'m not a robot' }).dblclick();


await page.getByRole('button',{name:'Submit Request'}).click() ;

await page.pause ()

}) ;


// test ('hit url',async({page})=>{
// await page.goto ("https://www.magupdate.co.uk/magazine-subscription/phrr");

// await page.waitForTimeout(3000);

// })