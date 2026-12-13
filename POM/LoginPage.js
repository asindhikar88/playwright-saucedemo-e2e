export class LoginPage{
    constructor(page){
        this.page=page;
        this.user=page.locator('#user-name');
        this.password=page.locator('#password');
        this.loginBtn=page.locator('#login-button');
    }

    async openApp(){
        await this.page.goto('https://www.saucedemo.com/');
    };

    async enterLoginInfo(username,password){
        await this.user.fill(username);
        await this.password.fill(password);
        await this.loginBtn.click();
    }
}