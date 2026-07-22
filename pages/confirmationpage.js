
class confirmationpage {

    constructor(page) {
        this.page = page;
        this.backhome = page.locator("#back-to-products");
    }

    async bhome(){
        await this.backhome.click();
    }
}




export default confirmationpage


//await page.locator("#back-to-products").click();
//await page.waitForTimeout(1000);