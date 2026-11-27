const { Builder,By,Key } = require('selenium-webdriver');

(async () => {
    let driver = await new Builder().forBrowser('chrome').build();

    for(let i = 0; i < 10; i++){
        await driver.executeScript(`window.open('https://github.com/login', '_blank');`);

        var tabs = await driver.getAllWindowHandles();
        await driver.switchTo().window(tabs[tabs.length - 1]);
    

    await driver.findElement(By.id('login_field')).sendKeys('murillosfcosta@gmail.com')
    await driver.findElement(By.id('password')).sendKeys('Murillo1441', Key.RETURN)
    }
})();