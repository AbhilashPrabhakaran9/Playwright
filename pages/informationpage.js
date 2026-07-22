
class informationpage {

constructor(page){

    this.page=page;
    this.checkButtonClick= page.locator("#checkout");

    this.firstnamefield = page.locator("#first-name");
    this.lastnamefield = page.locator("#last-name");
    this.postcode = page.locator("#postal-code");

    this.continueClick = page.locator("#continue");
}

async checkout(){
    await this.checkButtonClick.click();
}

async fnamefield(firstname){
    await this.firstnamefield.fill(firstname);
}

async lnamefield(lastname){
    await this.lastnamefield.fill(lastname);
}

async pcode(postalcode){
    await this.postcode.fill(postalcode);
}

async cclick(continuebutton){
    await this.continueClick.click();
}

}

export default informationpage

/*await page.locator("#checkout").click();
await page.waitForTimeout(1000);

await page.locator("#first-name").fill("ABHI");
await page.locator("#last-name").fill("LOVE");
await page.locator("#postal-code").fill("7878");
await page.waitForTimeout(1000);

await page.locator("#continue").click();*/