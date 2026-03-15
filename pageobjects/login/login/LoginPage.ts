import { Locator, Page } from "@playwright/test"

export class LoginPage {

    private readonly usernameTexbox: Locator
    private readonly passwordTexbox: Locator
    private readonly loginButton:Locator

    constructor(page: Page){
        this.usernameTexbox = page.locator('input#username')
        this.passwordTexbox = page.locator('input#password')

        this.loginButton = page.locator('//button[@type=\'submit\']')

    }

     async fillUsername(username: string){
       await this.usernameTexbox.fill(username)

    }

     async fillPassword(password: string){
        await this.passwordTexbox.fill(password)
        
    }

    async clickOnLoginButton(){
        await this.loginButton.click()
        
    }

    async doLogin(username: string, password:string){
        await this.fillUsername(username)
        await this.fillPassword(password)
        await this.clickOnLoginButton()




    }
    
}