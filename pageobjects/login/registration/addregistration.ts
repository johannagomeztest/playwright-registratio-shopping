import { Locator, Page } from "@playwright/test"

export class AddRegistrationPage {
    
    private readonly page: Page
    private readonly AddName: Locator
    private readonly AddLastName: Locator
    private readonly AddAge:Locator
    private readonly AddCountry: Locator
    private readonly AddEmail: Locator
    private readonly AddWeekdays: Locator
    private readonly AddPicture:Locator
    private readonly SaveRegistration: Locator
    

    constructor(page: Page){
   
        this.page = page
        this.AddName = page.locator("#name")
        this.AddLastName = page.locator("#last-name")
        this.AddAge = page.locator("xpath=//label[contains(., 'Edad')]/following-sibling::input")
        this.AddCountry = page.locator("#country")
        this.AddEmail = page.locator("#email")
        this.AddWeekdays = page.locator("#monday")
        this.AddPicture = page.locator("#picture")
        this.SaveRegistration = page.locator("#save-btn")


    }

    async AddRegistration (name: string, lastName: string, age:string, country:string, sex:string, email: string){

        await this.AddName.fill(name)
        await this.AddLastName.fill(lastName)
        await this.AddAge.fill(age)
        await this.AddCountry.selectOption(country)
        await this.page.locator(`input[value='${sex}']`).click()
        await this.AddEmail.fill(email)
        await this.AddWeekdays.check()
        await this.AddPicture.setInputFiles('images/casa.jfif')
        
    }

    async clickSave(){
        await this.SaveRegistration.click()


    }

}






