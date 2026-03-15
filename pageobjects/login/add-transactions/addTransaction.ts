import { Locator, Page } from "@playwright/test"

export class AddTransactionPage{

    private readonly AddTransactionButton: Locator
    private readonly AddTransactionDate: Locator
    private readonly AddTransactionAmount: Locator
    private readonly AddTransactionDescription: Locator
    private readonly saveTransactionButton: Locator
    private readonly page:Page

    private actualDateRow: Locator
    private actualAmountRow: Locator
    private actualDescriptionRow: Locator

    constructor (page:Page){
    
    this.page = page
    this.AddTransactionButton = page.locator('//button[contains(text(),\'Añadir transacción\')]')
    this.AddTransactionDate = page.locator('id=date')
    this.AddTransactionAmount= page.locator('id=amount')
    this.AddTransactionDescription = page.locator('id=description')
    this.saveTransactionButton = page.locator("//button[contains(text(),'Guardar')]")

    }


async AddTransactionPage(transationDate: string, transactionAmount: string, transactionDescription:string){

        await this.AddTransactionButton.click()
        await this.AddTransactionDate.fill(transationDate)
        await this.AddTransactionAmount.fill(transactionAmount)
        await this.AddTransactionDescription.fill(transactionDescription)
        await this.saveTransactionButton.click()


}

async getActualAmount(row:string){
        this.actualAmountRow = this.page.locator("//tbody[@id='transactions-list']//tr[1]//td[2]")
        return this.actualAmountRow.textContent()



    /*const actualDate = await page.locator("//tbody[@id='transactions-list']//tr[1]//td[1]").textContent()
    const actualAmount = await page.locator("//tbody[@id='transactions-list']//tr[1]//td[2]").textContent()
    const actualDescription = await page.locator("//tbody[@id='transactions-list']//tr[1]//td[3]").textContent()*/



}

}