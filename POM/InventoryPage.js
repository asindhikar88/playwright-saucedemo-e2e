import { expect } from "@playwright/test";
export class InventoryPage {
    constructor(page) {
        this.page = page;
        this.productCard = page.locator('.inventory_item').first();
        this.productName = page.locator('.inventory_item_name').first();
        this.productDescription = page.locator('.inventory_item_desc').first();
        this.productPrice = page.locator('.inventory_item_price').first();

        this.cartBtn1 = page.locator('#add-to-cart-sauce-labs-backpack');
        this.cartBtn2 = page.locator('#add-to-cart-sauce-labs-bike-light');

        this.removeBtn1 = page.locator('#remove-sauce-labs-backpack');

        this.cartbadge = page.locator('.shopping_cart_badge');
        this.cartLink = page.locator('.shopping_cart_link');

    }

    async verifyInventoryPage() {
        await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
    }
    async addProductAndOpenCart() {
        await this.cartBtn1.click();
        await this.cartBtn2.click();
        await expect(this.cartbadge).toHaveText('2');
        await this.cartLink.click();
    }
}