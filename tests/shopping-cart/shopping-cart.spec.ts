import { test, expect } from '@playwright/test';
import {faker} from '@faker-js/faker'
import { AddShoppingPage } from '../../pageobjects/login/shopping-cart/addshoppingcart';
import { NavigateTo } from '../../pageobjects/login/navigate/NavigateTo';

test('shopping new products', async ({ page }) => {
  
    const navigateTo = new NavigateTo(page)
    const addShoppingPage = new AddShoppingPage(page)

    await navigateTo.shoppingCardPage()
    

// 1. Agregar producto 1 cinco veces
    for (let i=0; i<5; i++){
        await addShoppingPage.addProduct1()  
}
// 2. Agregar uno de cada uno y luego remover
    await addShoppingPage.addToCart()  
    await addShoppingPage.removeProductCart()

    // EVIDENCIA 1: Carrito con productos
    await page.screenshot({ path: 'evidencias/1-carrito-lleno.png' });

// 3. Validar cantidades en el carrito
  const product1Quantity = await page
          .locator("//tbody[@id='cart-items']//td[contains(.,'Producto 1')]/ancestor::tr//td[3]//input")
          .inputValue()

  const product3Quantity = await page
          .locator("//tbody[@id='cart-items']//td[contains(.,'Producto 3')]/ancestor::tr//td[3]//input")
          .inputValue()

    expect (product1Quantity).toEqual('6')
    expect (product3Quantity).toEqual('1')

  // 4. Proceso de Checkout
    await addShoppingPage.viewCart()
    await addShoppingPage.clickCheckout()

  // Generar datos al formulario
    const name = faker.person.firstName()
    const email = faker.internet.email()
    const address = faker.location.streetAddress()
  
    await page.waitForTimeout(2000)

    const cardNumber = faker.finance.creditCardNumber()
    const expDate  = '11-2025'
    const cvvtarjeta = faker.finance.creditCardCVV()


    
    await addShoppingPage.addForm(name, email, address, cardNumber, expDate, cvvtarjeta)

    // --- EVIDENCIA 2: Formulario diligenciado
    await page.screenshot({ path: 'evidencias/2-formulario-pago.png' });
    
    await addShoppingPage.payCart()

// 5. Verificación final del mensaje de éxito
    const successMsg = page.locator("//h4[contains(.,'¡Tu compra fue exitosa!')]");
    await expect(successMsg).toBeVisible();

// --- EVIDENCIA 3: Confirmación de compra
     page.screenshot({ path: 'evidencias/3-resultado-exitoso.png', fullPage: true });

})