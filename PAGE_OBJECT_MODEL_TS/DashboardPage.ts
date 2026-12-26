import { Locator, Page } from "@playwright/test";

export class DashboardPage{

    page : Page;
    products : Locator;
    productTexts : Locator;
    cartLink : Locator;

    constructor(page:Page){
        this.page = page;
        this.products = page.locator(".card-body");
        this.productTexts = page.locator(".card-body b");
        this.cartLink = page.locator("[routerlink*='cart']");
    }

    async searchProductsAndAddToCart(productName : string){
        await this.products.first().waitFor();
        const titles = this.productTexts.allTextContents();
        console.log(titles); 
        const count = await this.products.count();
        for (let i = 0; i < count; ++i) {
            if (await this.products.nth(i).locator("b").textContent() === productName) {
                //add to cart
                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
            }
        }
    }

    async navigateToCartPage(){
        await this.cartLink.click();
    }
}
// module.exports = {DashboardPage};