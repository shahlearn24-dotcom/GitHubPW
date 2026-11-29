import { test } from "@playwright/test"

test.use({storageState : 'StorageStage.json'});

test('File storage stage',async({page})=>{
await page.goto ('https://naveenautomationlabs.com/opencart/index.php?route=account/account')

await page.waitForTimeout(5000);

})