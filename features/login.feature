#language: pt
Funcionalidade: Login no SauceDemo
    Realizar o login no siste www.saucedemo.com
    Esquema do Cenario: Login com Sucesso
        Dado que estou na pagina de login
        Quando preencho o "<usuario>" e a senha "<senha>"
        E clico em Login
        Entao vou para a pagina "<url>" e vejo "<titulo_secao>"
    Exemplos:
       | usuario           |senha        |   url     |    titulo_secao  |
       | standard_user     |secret_sauce | inventory |    Products      |
       | visual_user       |secret_sauce | inventory |    Products      |

