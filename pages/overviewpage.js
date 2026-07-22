
class overviewpage {

    constructor(page) {
        this.page=page;

        this.clickfinish = page.locator("#finish");
    }

    async fclick(){
        await this.clickfinish.click();
    }

}

export default overviewpage

//await page.locator("#finish").click();
//await page.waitForTimeout(1000);