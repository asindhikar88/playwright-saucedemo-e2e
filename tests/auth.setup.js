import { test as setup, expect } from '@playwright/test';
import testData from '../testdata/testData.json';

setup('auth setup test', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', testData[0].username);
    await page.fill('#password', testData[0].password);
    await page.click('#login-button');

    await page.context().storageState({
        path: 'playwright/.auth/standard_user.json'
    })
});