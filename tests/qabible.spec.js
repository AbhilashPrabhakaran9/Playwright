import test from "@playwright/test";
test('New URL to test',async({page})=>{
await page.goto("https://selenium.qabible.in");
console.log(await page.title());
});