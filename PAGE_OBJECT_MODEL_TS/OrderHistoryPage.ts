import { Page, Locator, expect } from "@playwright/test";

export class OrderHistoryPage{

    page : Page;
    orderConfirmationText : Locator;
    orderId : Locator;
    ordersHeaderLink : Locator;
    entireOrders : Locator;
    ordersRow : Locator;
    orderIdFromViewOrders : Locator;

    constructor(page : Page){
        this.page = page;
        this.orderConfirmationText = page.locator(".hero-primary");
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
        this.ordersHeaderLink = page.locator("button[routerlink*='myorders']");
        this.entireOrders = page.locator("tbody");
        this.ordersRow = page.locator("tbody tr");
        this.orderIdFromViewOrders = page.locator(".col-text");
    }

    async verifyOrderConfirmationText(){
        await expect(this.orderConfirmationText).toHaveText(" Thankyou for the order. ");
    }

    async getOrderId(){
        const orderId = await this.orderId.textContent();
        return orderId;
    }

    async clickOnOrderHeaderLink(){
        await this.ordersHeaderLink.click();
        await this.entireOrders.waitFor();
    }

    async clickOnFirstOrderAndVerifyOrderId(){
        const rows = this.ordersRow;
        const orderId = await this.getOrderId();
        
        for (let i = 0; i < await rows.count(); ++i) {
            const rowOrderId = await rows.nth(i).locator("th").textContent();

            if (orderId !== null && rowOrderId !== null && orderId.includes(rowOrderId)) {
                await rows.nth(i).locator("button").first().click();
                break;
            }
        }
    }
}
// module.exports = {OrderHistoryPage};