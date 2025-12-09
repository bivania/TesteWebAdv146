import {Given, When, Then} from '@cucumber/cucumber'
import LoginPage from "../pages/LoginPage.js"
import InventoryPage from '../pages/InventoryPage.js'

let loginPage, inventoryPage  // Variaveis/objectos para receber as classe

Given('que estou na pagina de login', async () => {
    // Instanciar as classes de mapeamento
    loginPage = new LoginPage(page)
    inventoryPage = new InventoryPage(page)

    // Abrir o navegador na página indicada
    await page.goto('https://www.saucedemo.com')
})

When('preencho o {string} e a senha {string}', async (usuario,senha) => {
    await loginPage.login(usuario,senha)
})

When('clico em Login', async () => {
    await loginPage.clicar_no_botao_login()
})

Then('vou para a pagina {string} e vejo {string}', async (url,titulo_secao) => {
    await inventoryPage.verificarPaginaInventario(url,titulo_secao)
    await page.waitForTimeout(2000) // Espera bruta de 2s/ alfinete
})