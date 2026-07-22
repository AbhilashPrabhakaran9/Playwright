import {test,expect} from '@playwright/test'
import loginpage from '../pages/loginpage.js'
import productspage from '../pages/productspage.js'
import cartpage from '../pages/cartpage.js'
import informationpage from '../pages/informationpage.js'
import overviewpage from '../pages/overviewpage.js'
import confirmationpage from '../pages/confirmationpage.js'

test('Demo site', async({page})=>{
await page.goto("https://www.saucedemo.com/");

const lp= new loginpage(page); //Object creation for loginpage.js
await lp.enterUsername("standard_user");
//await page.locator("#user-name").fill("standard_user");
//await page.waitForTimeout(1000);

await lp.enterPassword("secret_sauce");
//await page.locator("#password").fill("secret_sauce");
//await page.waitForTimeout(1000);

await lp.clickLogin();
//await page.locator("#login-button").click();
await page.waitForTimeout(1000);

await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html"); //ASSERTION CODE AFTER LOGIN


const pp = new productspage(page);
await pp.sortproducts();

//const suacedrop = await page.locator(".product_sort_container");
//await suacedrop.selectOption({index:2});
await page.waitForTimeout(1000);



const cp = new cartpage(page);
await cp.selectShirt();

//await page.locator(".btn.btn_primary.btn_small.btn_inventory").nth(5).click();
//await page.waitForTimeout(1000);

//await page.locator(".shopping_cart_link").click();
await page.waitForTimeout(1000);



const ip = new informationpage(page);
await ip.checkout();

//await page.waitForTimeout(1000);

await ip.fnamefield("ABHI");
//await page.waitForTimeout(1000);
await ip.lnamefield("LOVE");
//await page.waitForTimeout(1000);
await ip.pcode("5658");
//await page.waitForTimeout(1000);

await ip.cclick();


await page.waitForTimeout(1000);


/*await page.locator("#checkout").click();
await page.waitForTimeout(1000);

await page.locator("#first-name").fill("ABHI");
await page.locator("#last-name").fill("LOVE");
await page.locator("#postal-code").fill("7878");
await page.waitForTimeout(1000);

await page.locator("#continue").click();*/




const op = new overviewpage(page);
await op.fclick(); 
//await page.locator("#finish").click();
await page.waitForTimeout(1000);



const conp = new confirmationpage(page);
await conp.bhome();
//await page.locator("#back-to-products").click();
await page.waitForTimeout(1000);

await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html"); //ASSERTION CODE AFTER CLICKING BACK HOME








});