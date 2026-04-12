import { Locator, Page } from "@playwright/test";

export class AddShoppingPage {
    private readonly page: Page
    private readonly BtnAnadirCart1 : Locator
    private readonly BtnAnadirCart2: Locator
    private readonly BtnAnadirCart3: Locator
    private readonly RemoveProduct: Locator 
    private readonly BtnViewCart: Locator
    private readonly BtnCheckout: Locator 
    private readonly NameCheckout: Locator
    private readonly EmailCheckut: Locator
    private readonly AddressCheckut: Locator
    private readonly InforPayment: Locator
    private readonly CardNumber: Locator
    private readonly ExpDate: Locator
    private readonly CVVCheckout: Locator
    private readonly PayCheckout: Locator
    private readonly BtnContinueShopping: Locator

    constructor (page:Page){
        this.page = page
        this.BtnAnadirCart1 = page.locator("//h5[contains(., 'Producto 1')]/ancestor::div[contains(@class,'card-body')]//button")
        this.BtnAnadirCart2 = page.locator("//h5[contains(., 'Producto 2')]/ancestor::div[contains(@class,'card-body')]//button")
        this.BtnAnadirCart3 = page.locator("//h5[contains(., 'Producto 3')]/ancestor::div[contains(@class,'card-body')]//button")
        this.RemoveProduct =  page.locator("//button[text()='Eliminar']").nth(1)
        this.BtnViewCart =  page.locator("button#view-cart-btn")
        this.BtnCheckout= page.locator("id=checkout-btn")
        this.NameCheckout = page.locator("id=name")
        this.EmailCheckut = page.locator("id=email")
        this.AddressCheckut = page.locator("id=address")
        this.InforPayment = page.locator("//a[@href='#paymentInfo']")
        this.CardNumber = page.locator("id=card-number")
        this.ExpDate = page.locator("id=card-expiry")
        this.CVVCheckout = page.locator("id=card-cvc")
        this.PayCheckout = page.locator("id=place-order-btn")
        this.BtnContinueShopping = page.locator("id=continue-shopping-btn")
    }

    async addProduct1(){
      await this.BtnAnadirCart1.click()       
    }

    async addToCart(){
      await this.BtnAnadirCart1.click()
      await this.BtnAnadirCart2.click()
      await this.BtnAnadirCart3.click()    
    }

    async removeProductCart() {
      await this.RemoveProduct.click()
    }

    async viewCart(){
      await this.BtnViewCart.click()
    }

    async clickCheckout(){
      await this.BtnCheckout.click()
    }

    async addForm(name: string, email: string, address: string, cardNumber: string, expDate: string, cvvtarjeta: string){
      await this.NameCheckout.fill(name)
      await this.EmailCheckut.fill(email)
      await this.AddressCheckut.fill(address)
// Hacemos el click aquí adentro para desplegar el siguiente formulario del acordeon
      await this.InforPayment.click()
      await this.CardNumber.fill(cardNumber)
      await this.ExpDate.fill(expDate)
      await this. CVVCheckout.fill(cvvtarjeta)
    }

    async payCart(){
      await this.PayCheckout.click()
    }
}