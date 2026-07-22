

class productspage {

    constructor(page)
{
    this.page=page;
    this.saucedrop = page.locator(".product_sort_container");
    this.selectdrop = this.saucedrop.selectOption({index:2});
}


async sortproducts(){

    await this.saucedrop;
    await this.selectdrop;

}


}

export default productspage

//const suacedrop = await page.locator(".product_sort_container");
//await suacedrop.selectOption({index:2});