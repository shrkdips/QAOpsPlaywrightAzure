class LoginPage{
    constructor(page){
        this.page = page;
        this.userName = page.locator("#userEmail");
        this.password = page.locator("#userPassword");
        this.SignInButton = page.locator("[value='Login']");
    }

    async landingPage(){
        await this.page.goto("https://rahulshettyacademy.com/client");
    }

    async validLogin(userName, password){
        await this.userName.fill(userName);
        await this.password.fill(password);
        await this.SignInButton.click();
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = {LoginPage};