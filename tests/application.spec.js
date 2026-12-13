// import { test, expect } from '@playwright/test';
// import { InventoryPage } from '../POM/InventoryPage';
// import { CartPage } from '../POM/CartPage';
// import { CheckoutPage } from '../POM/CheckoutPage';
// import { CompleteOrderPage } from '../POM/CompleteOrderPage';
// import jsonData from '../testdata/testData.json';

// test('e2e test', async ({ page }) => {

//     const inventoryPageInstance = new InventoryPage(page);
//     const cartPageInstance = new CartPage(page);
//     const checkoutPageInstance = new CheckoutPage(page);
//     const completeOrderPageInstance = new CompleteOrderPage(page);

//     await page.goto('https://www.saucedemo.com/');

//     await page.goto('https://www.saucedemo.com/inventory.html');

//     await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

//     await inventoryPageInstance.verifyInventoryPage();

//     await inventoryPageInstance.addProductAndOpenCart();

//     await cartPageInstance.checkoutButtonClick();

//     await checkoutPageInstance.enterCheckoutInfo(
//     jsonData[3].firstName,
//     jsonData[3].lastName,
//     jsonData[3].postalCode
// );

// await checkoutPageInstance.clickFinish();

// const successMessage =
//     await completeOrderPageInstance.verifyOrderComplete();
//     console.log('Thank you for your order!', successMessage);
// });


import { test, expect } from '../Fixtures/pageFixtures';
import jsonData from '../testdata/testData.json';

test( 'e2e test',async ({ page,inventoryPage,cartPage,checkoutPage,completeOrderPage }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.goto(
            'https://www.saucedemo.com/inventory.html'
        );

        await expect(page)
            .toHaveURL(
                'https://www.saucedemo.com/inventory.html'
            );

        await inventoryPage.verifyInventoryPage();

        await inventoryPage.addProductAndOpenCart();

        await cartPage.checkoutButtonClick();

        await checkoutPage.enterCheckoutInfo(
            jsonData[3].firstName,
            jsonData[3].lastName,
            jsonData[3].postalCode
        );

        await checkoutPage.clickFinish();

        const successMessage =
            await completeOrderPage.verifyOrderComplete();

        console.log(successMessage);
    });