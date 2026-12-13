import { expect } from '@playwright/test';

export class CompleteOrderPage {

    constructor(page){
        this.page = page;
        this.verifyHeader = page.locator('.complete-header');
    }

    async verifyOrderComplete(){
        await expect(this.verifyHeader)
            .toHaveText('Thank you for your order!');

        return await this.verifyHeader.textContent();
    }
}