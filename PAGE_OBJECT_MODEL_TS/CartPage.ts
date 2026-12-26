import { Locator, Page } from "@playwright/test";

export class CartPage {

    page : Page;
    cartItems : Locator;
    filteredCartItem : Locator;
    checkOutButton : Locator;

    constructor(page : Page){
        this.page = page;
        this. cartItems = page.locator("div li");
        this.filteredCartItem = page.locator("h3:has-text('ZARA COAT 3')");
        this.checkOutButton = page.getByRole('button', {name: 'Checkout'});
    }

    async cartItemToBeVisible(){
        await this.cartItems.first().waitFor();
        const bool = await this.filteredCartItem.isVisible();
        return bool;
    }

    async clickOnCheckoutButton(){
        await this.checkOutButton.click();
    }
}
// module.exports = {CartPage};