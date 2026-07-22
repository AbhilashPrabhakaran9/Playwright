import test from "@playwright/test"
test('Interacting commands', async({page})=>{
await page.goto("https://selenium.qabible.in/simple-form-demo.php");

await page.locator("#single-input-field").fill("Testing"); //Single or Double quotes are acceptable
await page.waitForTimeout(1000);

await page.locator(".btn.btn-primary").nth(0).click();
await page.waitForTimeout(1000);

console.log(await page.locator("#message-one").textContent());





});