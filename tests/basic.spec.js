import test from "@playwright/test";

test('@smoke Calendar Handling',async({page})=>{
await page.goto("https://news.google.com/home?hl=en-IN&gl=IN&ceid=IN%3Aen")
console.log(await page.title());
});

test('New URL to test', async({page})=>{
await page.goto("https://selenium.qabible.in");
console.log(await page.title());
});