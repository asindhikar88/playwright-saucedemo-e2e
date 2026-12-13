import { test as base } from '@playwright/test';

import { InventoryPage } from '../POM/InventoryPage';
import { CartPage } from '../POM/CartPage';
import { CheckoutPage } from '../POM/CheckoutPage';
import { CompleteOrderPage } from '../POM/CompleteOrderPage';


export const test = base.extend({

    inventoryPage: async ({ page }, use) => {

        await use(new InventoryPage(page));
    },

    cartPage: async ({ page }, use) => {

        await use(new CartPage(page));
    },

    checkoutPage: async ({ page }, use) => {

        await use(new CheckoutPage(page));
    },

    completeOrderPage: async ({ page }, use) => {

        await use(new CompleteOrderPage(page));
    }

});

export { expect } from '@playwright/test';