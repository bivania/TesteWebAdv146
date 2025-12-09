export default class InventoryPage {
    constructor(page){
        this.page = page
        this.title = '.title'
    }

    async verificarPaginaInventario(url, titulo_secao){
        // Existem tipos de espera diferentes
        // Esperar por um tempo fixo
        // O ideal é esperar por um elemento ser carregado na página
        // Vamos esperar pelo elemento cuja a classe é title
        await this.page.waitForSelector(this.title)

        // Esta constante guardao que está escrito neste localizador <localizador>
        const titulo_atual = await this.page.textContent(this.title)

        // Se o título actual não inclui o título da sessão
        if(!titulo_atual.includes(titulo_secao)){
            throw new Error('Login falhou: não é a página do inventário');
        }
    }
}