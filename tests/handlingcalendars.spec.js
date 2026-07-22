import test from '@playwright/test';
test('Calendar Handling',async({page})=>{

    await page.goto("https://selenium.qabible.in/date-picker.php");
    await page.locator('#single-input-field').click();
    const tablelocator = page.locator("//table[@class='table-condensed']").nth(0);
    await tablelocator.locator("xpath= .//tbody/tr[3]/td[4]").click();
    await page.waitForTimeout(1000);
    await page.locator('#button-one').click();

});