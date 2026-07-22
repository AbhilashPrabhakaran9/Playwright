import {test,expect} from '@playwright/test';
import type {Page} from '@playwright/test';
//import {test,expect,Page} from '@playwright/test'; //This is also correct - For my info

import loginpage from '../pageobjects-ts/loginpage';

//const {test,expect} = require('@playwright/test'); //Remove this step

test('Page Playwright test',async ({page}:{page:Page}) => {
 
await page.goto("https://www.saucedemo.com/");

//await page.locator("#user-name").fill("standard_user");
const lp = new loginpage(page);
await lp.enterUsername("standard_user");

//await page.locator("#password").fill("secret_sauce");
await lp.enterPassword("secret_sauce");

//await page.locator("#login-button").click();
await lp.clickLogin();

await page.waitForTimeout(1000);

await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
//await expect(page.locator(".title")).toHaveText("Products"); [For my information]

});