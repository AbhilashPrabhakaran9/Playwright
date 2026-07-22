import test from "@playwright/test";

test('Checkbox demo',async({page})=>{
await page.goto("https://selenium.qabible.in/check-box-demo.php");
await page.locator("#check-box-one").click(); //I can use .click() or .check()
await page.waitForTimeout(1000);
//console.log(await page.locator("#check-box-two").isChecked());
//console.log(await page.locator("#check-box-one").isChecked());
//console.log(await page.locator("#check-box-two").isVisible());

//await page.pause(); //In debug mode

});


test('Radio button demo',async({page})=>{
await page.goto("https://selenium.qabible.in/radio-button-demo.php");
await page.locator("#inlineRadio1").click();
await page.waitForTimeout(1000);
//console.log(await page.locator("#inlineRadio1").isEnabled());
console.log(await page.locator("#inlineRadio1").isDisabled());


});

test('Drop downs',async({page})=>{
await page.goto("https://selenium.qabible.in/select-input.php");
const dropdown = await page.locator("#single-input-field");

await dropdown.selectOption({index:1}); //selectByIndex
await page.waitForTimeout(1000);

await dropdown.selectOption('Yellow') //selectByValue
await page.waitForTimeout(1000);

await dropdown.selectOption({label:'Orange'}); //selectByVisibleText - Green in single quote
await page.waitForTimeout(1000);

await page.waitForLoadState('networkidle'); //WAIT FOR LOAD STATE

await page.waitForSelector('#single-input-field'); //WAIT FOR SELECTOR

await page.waitForURL("https://selenium.qabible.in/select-input.php"); //WAIT FOR URL


});

