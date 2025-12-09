import { defineConfig } from "@playwright/test"

export default defineConfig({
    testDir: './features', // diretorio onde estão os arquivos de testes (.features)
    timeout: 30000, // tempo maximo de execução em milsegundospara cada teste
    retries: 1, // numero de tentativas em caso de falha
    reporter: [ ['list']], // tipo de reporter
    use: {
        baseURL: 'https://www.saucedemo.com', // url base dos testes
        headless: false, // executar em modo headless ou não
        screenshots: 'only-on-failure', // capturar screenshots apenas em caso de falha
        video: 'retain-on-failure', // gravar videos apenas em caso de falha
    },
        
    reporter: [['list'], ['html', {outputFolder: 'report-html'}]] // gerar relatorio html, mas nao abrir automaticamente
})
