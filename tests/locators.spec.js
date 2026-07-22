import test from "@playwright/test";
test('Learning ID locators', async({page})=>{
await page.goto("https://selenium.qabible.in/simple-form-demo.php");

await page.locator('#button-two'); //Using id
await page.locator('.form-control').nth(0);//Using class - FOR DEMO PURPOSE

await page.locator("button[id='button-one']") //CSS Selector
//button[@id='button-one'] --- Relative xpath

await page.locator("//input[@id='value-a']"); //Enter value A - Using relative xpath
await page.locator("#value-b"); //Enter value B - Using id locator
await page.locator('.form-control').nth(3); //Get total button - Using class locator

await page.getByLabel('Select Color'); //get by label special locator

await page.getByText("Show Message"); //get by text special locator

await page.getByPlaceholder("Message"); //get by placeholder special locator

await page.getByRole("button",{name:"Show Message"}); //get by role special locator

await page.getByPlaceholder("Enter Value").nth(1); //Enter value using place holder

//Extra codes, check this in chatgpt for knowing
await page.pause(); //For debugging purpose, to know what is happening
await page.goBack();
await page.goForward();


});