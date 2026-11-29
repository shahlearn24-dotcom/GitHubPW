import test, { FileChooser } from "@playwright/test"

//while uploading file DOM should have attri : type ="file"

test ('upload single file',async({page})=>{  
    await page.goto("https://naveenautomationlabs.com/opencart/ui/file-upload.html")
    await page.locator("#single-file").setInputFiles("C:/Users/ackis/Downloads/20261101020839.pdf");

    await page.pause() ;

})

test ('multiple file upload',async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/ui/file-upload.html");
    page.locator("#multi-file")
    .setInputFiles(["C:/Users/ackis/Downloads/author-signature-style-8.csv",
                    "C:/Users/ackis/Downloads/AkashManual.word.docx"])

    await page.pause();

})

test ('singleMulti files upload with NO type attri',async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/ui/file-upload.html");
    
    let [fileupload] = await Promise.all([
        page.waitForEvent("filechooser"),
        page.locator("button[id='custom-upload-btn']").click()
    ]);

    // if single file upload : fileupload.setFiles() 
    // for multiple file upload : fileupload.setFiles([])

    fileupload.setFiles(["C:/Users/ackis/Downloads/AkashManual.word.docx",
            "C:/Users/ackis/Downloads/screenshot (2).png"])

            await page.pause();
})

test ('add mutiFiles with no type1',async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/ui/file-upload.html");

    let [filechoosing] = await Promise.all([ 
        page.waitForEvent ("filechooser"),//1) waitFor event_filechooser
        page.locator("button#custom-upload-btn").click() //2)|waitTo find locator
    ])
    filechoosing.setFiles(["C:/Users/ackis/Downloads/screenshot (3).png",
                    "C:/Users/ackis/Downloads/screenshot (2).png"])
        await page.pause()
})