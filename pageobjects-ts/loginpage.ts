import {type Page, type Locator} from '@playwright/test'

class loginpage {
    page: Page;
    unfield: Locator;
    pwfield: Locator;
    loginbutton: Locator;


    constructor(page: Page) {
        this.page=page;
        this.unfield = page.locator("#user-name");
        this.pwfield = page.locator("#password");
        this.loginbutton = page.locator("#login-button");

    }

    async enterUsername(username:string){
        await this.unfield.fill(username);
    }

    async enterPassword(password:string){
        await this.pwfield.fill(password);
    }

    async clickLogin(){
        await this.loginbutton.click();
    }
} 

export default loginpage;