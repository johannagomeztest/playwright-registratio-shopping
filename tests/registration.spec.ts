import {test, expect} from '@playwright/test'

test('registration', async ({ page }, testInfo) => {

    await page.goto('http://127.0.0.1:5501/register.html')

    const name ='Johanna'
    const lastName ='Gómez'
    const age = '25'
    const country = 'Colombia'
    const email = 'johanitagomez17@gmail.com'
    const sex = 'F'

    await page.locator("id=name").fill(name)
    await page.locator("id=last-name").fill(lastName)
    await page.locator("xpath=//label[contains(., 'Edad')]/following-sibling::input").fill(age)
    await page.locator("id=country").selectOption(country)
    await page.locator(`input[value='${sex}']`).click()
    await page.locator("id=email").fill(email)
    await page.locator("id=monday").click()
    await page.locator("id=picture").setInputFiles('images/casa.jfif')

    /*await testInfo.attach('register1', {
        body: await page.screenshot(),
        contentType: 'image/png'
    })
    await page.screenshot({path: 'screenshots/register1.png', fullPage:true})*/

    const [summaryPage] = await Promise.all(

    [
        page.waitForEvent('popup'),
        page.locator ("id=save-btn").click()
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

    /*await summaryPage.screenshot({path: 'screenshots/register2.png', fullPage: true})
    await testInfo.attach('register2', { // deja las imagenes en el reporte
        body: await summaryPage.screenshot(),
        contentType: 'image/png'
    })*/


    await page.pause()

   });

   