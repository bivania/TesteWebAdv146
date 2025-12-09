import { BeforeAll, AfterAll } from "@cucumber/cucumber";
import {chromium } from "playwright";

let browser, context, page; // variaveis do playwright

BeforeAll( async () => {
    // Abrir o navegador
    browser = await chromium.launch({ headless: false})
    context = await browser.newContext()
    page = await context.newPage()
    global.page = page  // tornar a variavel page global
})

AfterAll( async () => {
    // Fechar o navegador
    await browser.close()


})