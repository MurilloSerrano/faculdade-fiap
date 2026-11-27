// importar o módulo o selenium e utilizar a classe B 
const { Builder } = require('selenium-webdriver');

(async () => {
    let driver = await new Builder().forBrowser('chrome').build();
    for (let i = 0; i < 10; i++) {
        await driver.executeScript(`window.open('http://127.0.0.1:5500/index.html', '_blank');`);
    }
    console.log('foram abertos as páginas')
})();

