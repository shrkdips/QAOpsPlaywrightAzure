class CartPage {
    constructor(page){
        this.page = page;
        this. cartItems = page.locator("div li");
        this.filteredCartItem = page.locator("h3:has-text('ZARA COAT 3')");
        this.checkOutButton = page.getByRole('button', {name: 'Checkout'});
    }
    //visibility
    async cartItemToBeVisible(){
        await this.cartItems.first().waitFor();
        const bool = await this.filteredCartItem.isVisible();
        return bool;
    }
    //click action
    async clickOnCheckoutButton(){
        await this.checkOutButton.click();
    }
}
//export
module.exports = {CartPage};