export class CheckoutPage {
    constructor(page) {
        this.page = page;
        this.firstNameInput = page.locator('#first-name');
        this.lastNameInput = page.locator('#last-name');
        this.postalCodeInput = page.locator('#postal-code');
        this.continueBtn = page.locator('#continue');
        this.cancelBtn = page.locator('#cancel');
        this.finishBtn = page.locator('#finish');
    };

    async enterCheckoutInfo(firstName, lastName, postalCode) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
        await this.continueBtn.click();
    };

    async clickFinish() {
        await this.finishBtn.click();
    }
}
