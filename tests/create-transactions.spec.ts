import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { LoginPage } from '../pageobjects/login/login/LoginPage';
import { NavigateTo } from '../pageobjects/login/navigate/NavigateTo';

test('create transactions', async ({ page }) => {
    // 1. Aumentamos el tiempo a 60 segundos
    test.setTimeout(60000); 

    const navigateTo = new NavigateTo(page)
    await navigateTo.loginPage()


    // Login
    await page.locator('input#username').fill('user');
    await page.locator('input#password').fill('pass');
    await page.locator('button[type="submit"]').click();

    // 2. ESPERA CRUCIAL: Esperar a que el botón azul aparezca en pantalla
    // Usamos el texto exacto que se ve en tu imagen
    const btnAnadir = page.getByRole('button', { name: 'Añadir transacción' });
    await btnAnadir.waitFor({ state: 'visible', timeout: 10000 });

    for (let i = 0; i < 5; i++) { // Probemos con 5 primero
        // Hacer clic en el botón azul
        await btnAnadir.click();

        // 3. ESPERAR AL MODAL: Esperar que el campo 'date' sea visible
        const inputDate = page.locator('id=date');
        await inputDate.waitFor({ state: 'visible' });

        // Llenar datos
        await inputDate.fill('2023-12-26');
        await page.locator('id=amount').fill(faker.number.int({ min: 100, max: 300 }).toString());
        await page.locator('id=description').fill(faker.person.firstName());

        // Guardar
        const btnGuardar = page.locator("button:has-text('Guardar')");
        await btnGuardar.click();

        // Esperar a que el modal se cierre (el botón Guardar desaparece)
        await expect(btnGuardar).not.toBeVisible();
        
        console.log(`✅ Transacción ${i + 1} completada`);
    }
});