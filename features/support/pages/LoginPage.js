export default class LoginPage {
    constructor(page) {   // mapeamento dos localizadores/locators
        this.page = page
        this.username = '#user-name'
        this.password = '#password'
        this.loginButton = '[data-test="login-button"]'
        this.url = 'https://www.saucedemo.com'
    }

    // Funções que interagem com os elementos da página
    async login(username,password) {
         await this.page.fill(this.username,username)
         await this.page.fill(this.password,password)

    }

       async clicar_no_botao_login(){
        // Clicar no localizador
        await this.page.click(this.loginButton)
    }
}