import { Locator, Page, expect } from "@playwright/test";

export class CheckoutPage{

    page : Page;
    countryField : Locator;
    dropdownOption : Locator;
    emailIdLabel : Locator;
    placeorderButton : Locator;

    constructor(page : Page){
        this.page = page;
        this.countryField = page.locator("[placeholder*='Country']");
        this.dropdownOption = page.locator(".ta-results");
        this.emailIdLabel = page.locator(".user__name label[type='text']").first();
        this.placeorderButton = page.locator(".action__submit");
    }

    async selectCountry(){
        await this.countryField.pressSequentially('ind', { delay: 150 });
        const dropdown = this.dropdownOption;
        await dropdown.waitFor();
        const optionsCount = await dropdown.locator("button").count();
        for (let i = 0; i < optionsCount; ++i) {
            const text = await dropdown.locator("button").nth(i).textContent();
            if (text === "India") {
                await dropdown.locator("button").nth(i).click();
                break;
            }
        }
    }

    async VerifyEmailId(username : string) {
    await expect(this.emailIdLabel).toHaveText(username);
    }

    async clickOnPlaceOrderButton(){
        await this.placeorderButton.click();
    }

}
// module.exports = {CheckoutPage};