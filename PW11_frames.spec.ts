import test, { Frame } from "@playwright/test";


test('frame handling',async({page})=>{
await page.goto("https://www.formsite.com/templates/registration-form-templates/vehicle-registration-form/");
await page.getByTitle("Vehicle-Registration-Forms-and-Examples").click();
let frameBe = page.frameLocator("#frame-one748593425") ;

await frameBe.getByRole('textbox',{name:'Proposal title *'}).fill("Jeewan Shah");
await frameBe.getByRole('textbox',{name:'Location'}).fill("Sir Amol TABLE!");
await frameBe.getByRole('textbox',{name:'Location'}).fill("Sir Amol TABLE!");

await frameBe.getByRole ('textbox',{name:`Proposed date *`}).fill("11/23/2026");
await frameBe.getByRole ('textbox',{name:"Description *"}).fill("https://www.formsite.com/templates/registration-form-templates/vehicle-registration-form/");
await frameBe.getByRole ('textbox',{name:"First Name *"}).fill("MASTER AMOL#");
await frameBe.getByRole ('textbox',{name:"Last Name *"}).fill("GURAV SIR");
await frameBe.getByRole ('textbox',{name:"Street Address *"}).fill("OPPOSITE HDFC BANK,PDJCSHBJVD SOC,42/3 .");
await frameBe.getByRole ('textbox',{name:"City *"}).fill("DUBAI");
await page.waitForTimeout(2000);

await frameBe.getByLabel("State *").selectOption("Arkansas");
await frameBe.getByRole ('textbox',{name:"Zip Code *"}).fill("411044");
await frameBe.getByRole ('textbox',{name:"Phone Number *"}).fill("(020) 788-888");
await frameBe.getByRole ('textbox',{name:"Email Address *"}).fill("amolgurav2727@gmail.com");
await frameBe.getByRole ('button',{name:"Submit"}).click();

await page.pause()
// await page.waitForTimeout(4000);

})


test ('frame header ele test',async({page})=>{
await page.goto ("https://www.londonfreelance.org/courses/frames/index.html");
let header = await page.frameLocator("frame[name='main']")
    .getByRole('heading',{level:2}).innerText() ;

    await page.waitForTimeout(5000);

    console.log(header);
})

test ('footer title capture',async({page})=>{
await page.goto("https://www.londonfreelance.org/courses/frames/index.html");
let footerText = await page.frameLocator("frame[name='bot']").getByRole('heading',{level : 2}).innerText();
console.log(footerText);

})

test ('frames count',async({page})=>{
await page.goto("https://www.londonfreelance.org/courses/frames/index.html");

await page.waitForTimeout(5000);
let frameS : Frame [] = page.frames();
let frameCount = frameS.length;
console.log("frameCount : ",frameCount);

    for(let fm of frameS) {
        let fmName = fm.name() ;
        let fmlink = fm.url();
    console.log(fmName ,':',fmlink);
    }
})

test ('nestedFrames',async({page})=>{
await page.goto("https://www.dezlearn.com/nested-iframes-example/");
await page.frameLocator("iframe#parent_iframe").frameLocator("iframe#iframe1")
.getByRole('button',{name : 'Click Here'}).click();

await page.waitForTimeout(3000);

})

test('parentChild text',async({page})=>{
await page.goto("https://www.dezlearn.com/nested-iframes-example/");
let parentVar = page.frameLocator("iframe#parent_iframe")
let childVar = parentVar.frameLocator("iframe#iframe1");

childVar.getByRole('button',{name : 'Click Here'}).click();

let chilText = await childVar.locator("p#processing").innerText();
console.log(chilText);

parentVar.getByRole('button',{name : 'Click Here'}).click();
await page.waitForTimeout(2000);
let parText =  await parentVar.locator("p#processing").innerText();
console.log(parText);

await page.waitForTimeout(3000);
})