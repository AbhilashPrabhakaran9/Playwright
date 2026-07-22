

class loginpage {

constructor(page){

    this.page=page;

    this.usernamefield = page.locator("#user-name");
    this.passwordfield = page.locator("#password");
    this.loginbutton = page.locator("#login-button");
}

async enterUsername(username){
    await this.usernamefield.fill(username);
}

async enterPassword(password){
    await this.passwordfield.fill(password);
}

async clickLogin(loginbutton){
    await this.loginbutton.click();
}


}

export default loginpage