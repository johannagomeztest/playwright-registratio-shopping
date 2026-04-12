import {test, expect} from '@playwright/test'
import { AddRegistrationPage } from '../pageobjects/login/registration/addregistration'
import { NavigateTo } from '../pageobjects/login/navigate/NavigateTo'
import { faker} from '@faker-js/faker'

test('userRegistration', async ({ page }) => {

    const navigateTo = new NavigateTo(page)
    await navigateTo.registrationPage()
    
    const addRegistrationPage = new AddRegistrationPage(page)

    const name =faker.person.firstName()
    const lastName = faker.person.lastName().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    const age = faker.number.int({min:18, max:70}).toString()
    const country = 'Colombia'
    const email = faker.internet.email()
    const sex = faker.helpers.arrayElement(['F','M'])

    await page.screenshot({ path: 'evidencias/inicio.png' })

    await addRegistrationPage.AddRegistration(name, lastName, age, country, sex, email)
   
    await page.screenshot({ path: 'evidencias/formulario.png' });

    const [summaryPage] = await Promise.all(

    [
        page.waitForEvent('popup'),
        addRegistrationPage.clickSave()        
    ]
    )
    
    await summaryPage.waitForLoadState()
    await expect(summaryPage).toHaveTitle('Summary')

    const currentName = await summaryPage.locator("//strong[contains(., 'Nombre')]/ancestor::p").textContent()
    const currentLastName = await summaryPage.locator("//strong[contains(., 'Apellido')]/ancestor::p").textContent()
    const currentAge = await summaryPage.locator("//strong[contains(., 'Edad')]/ancestor::p").textContent()
        
    expect(currentName).toContain(name)
    expect(currentLastName).toContain(lastName)
    expect(currentAge).toContain(age)

    await summaryPage.screenshot({ path: 'evidencias/resultado.png' })
    await page.pause()
   }
  );

   