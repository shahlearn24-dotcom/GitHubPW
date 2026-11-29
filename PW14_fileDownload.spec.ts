import test, { expect } from "@playwright/test";
import fs, { existsSync } from "fs";

test ('fileDownload',async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/download");

    let [download] = await Promise.all([
        page.waitForEvent ("download"),
        page.getByText("Sonu_Kumar_Resume_OI_Zomato.pdf").click()
    ]);
//download.failure()will return null | 
// toBeNull()for no error occurred during the download process."  
    expect(await download.failure()).toBeNull();

    // To get the file name :
    console.log("downloaded file name is : ",download.suggestedFilename());

    //To download to a specific folder : 
    let filePath = './downloads/'+download.suggestedFilename();
    await download.saveAs(filePath);

    //To verify that the file exists : (here we have imported fs(FILE SYSTEM) from nodeJS lab)
    expect(fs.existsSync(filePath)).toBeTruthy() ;

    //to verify the file size :>0
    let filesize = fs.statSync (filePath).size; //to store the value in the new variable
    console.log("file size in bytes",filesize); //print the size 
    expect(filesize).toBeGreaterThan(0); //compare with 0

    await page.pause()

})
//File upload is a browser feature
//File Download is a directory feature

