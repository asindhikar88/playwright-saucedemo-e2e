import { expect } from "@playwright/test";
export class CartPage{
    constructor(page){
        this.page=page;
        this.removeBtn=page.locator('#remove-sauce-labs-bike-light');
        this.checkoutBtn=page.locator('#checkout');
        this.continueShoppingBtn=page.locator('#continue-shopping');

    }

    async removeButton(){
        if(await this.removeBtn.isVisible()){
            await this.removeBtn.click();
        }       
    }   

    async continueShoppingButtonClick(){
        if (await this.continueShoppingBtn.isVisible()){
            await this.continueShoppingBtn.click();
        }
    }

    async checkoutButtonClick(){
        await expect(this.checkoutBtn).toBeVisible();
        await this.checkoutBtn.click();
    }
}
         
