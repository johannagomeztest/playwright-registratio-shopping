import {test, expect} from '@playwright/test'
import { NavigateTo } from '../pageobjects/login/navigate/NavigateTo';
import { LoginPage } from '../pageobjects/login/login/LoginPage';
import { AddTransactionPage } from '../pageobjects/login/add-transactions/addTransaction';
import { faker } from '@faker-js/faker';

test('login', async ({ page }) => {

    /*await page.goto('http://127.0.0.1:5500/login.html')*/
    
    await test.step('Navigating To login page', async() => {
        const navigateTo = new NavigateTo(page)
        await navigateTo.loginPage()
    })

    const transationDate = '2023-12-31'
    const transactionAmount = faker.number.int({min:500, max:5000}).toString()
    const transactionDescription = faker.food.description()


    await test.step('Log in', async() => {
        const loginPage = new LoginPage(page)
        await loginPage.doLogin('user','pass')
        await page.waitForTimeout(2000)    
    })

    await test.step('Add transaction', async() =>{
    const addTransactionPage = new AddTransactionPage(page)
    await addTransactionPage.AddTransactionPage(transationDate, transactionAmount, transactionDescription)
    const actualDate = await page.locator("//tbody[@id='transactions-list']//tr[1]//td[1]").textContent()
    const actualAmount = await page.locator("//tbody[@id='transactions-list']//tr[1]//td[2]").textContent()
    const actualDescription = await page.locator("//tbody[@id='transactions-list']//tr[1]//td[3]").textContent()

    expect(actualDate).toEqual(transationDate)
    expect(actualAmount).toEqual(transactionAmount)
    expect(actualDescription).toEqual(transactionDescription)
    })
  
})

