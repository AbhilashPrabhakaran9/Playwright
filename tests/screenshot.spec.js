import {test,expect} from "@playwright/test";
test('Using web element commands', async ({page})=>{
await page.goto("https://selenium.qabible.in/simple-form-demo.php");
await page.locator('#single-input-field').fill("Automation");

await page.locator('#button-one').click(); 

await page.screenshot({path:'Screenshots/screenshot.png'}); //I can comment this code line if i want because 
//bottom code-il screenshot edukkunundu
expect(await page.screenshot()). toMatchSnapshot('Obsqura.png',{threshold: 0.2});


});