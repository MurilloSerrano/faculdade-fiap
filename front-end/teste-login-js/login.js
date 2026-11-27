const { Builder, By, Key } = require('selenium-webdriver');

(async () => {
    let driver = await new Builder().forBrowser('chrome').build();
    
    await driver.get('https://github.com/login');
    await driver.findElement(By.id('login_field')).sendKeys('murillosfcosta@gmail.com')
    await driver.findElement(By.id('password')).sendKeys('Murillo1441.', Key.RETURN)

    console.log('login realizado no github')
})();