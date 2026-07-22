
class cartpage {

constructor(page) {

    this.page=page;
    this.clickShirt = page.locator(".btn.btn_primary.btn_small.btn_inventory").nth(5);
    this.clickCartIcon = page.locator(".shopping_cart_link");
}

async selectShirt(){
    await this.clickShirt.click();
    await this.clickCartIcon.click();
}



}

export default cartpage;


//await page.locator(".btn.btn_primary.btn_small.btn_inventory").nth(5).click();
//await page.waitForTimeout(1000);

//await page.locator(".shopping_cart_link").click();
//await page.waitForTimeout(1000);