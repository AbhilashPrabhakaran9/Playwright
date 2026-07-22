import test from "@playwright/test";
test('Using web element commands', async ({page})=>{
await page.goto("https://selenium.qabible.in/simple-form-demo.php");
await page.locator('#single-input-field').fill("Automation");

await page.locator('#button-one').click(); 


});