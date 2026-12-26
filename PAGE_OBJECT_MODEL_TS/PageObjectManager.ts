import {Page} from '@playwright/test';
import { CartPage } from "./CartPage";
import { CheckoutPage } from "./CheckoutPage";
import { DashboardPage } from "./DashboardPage";
import { LoginPage } from "./LoginPage";
import { OrderHistoryPage } from "./OrderHistoryPage";

export class PageObjectManager{

    page : Page;
    loginPage : LoginPage;
    dashboardPage :DashboardPage;
    cartPage : CartPage;
    checkoutPage : CheckoutPage;
    orderHistoryPage : OrderHistoryPage;

    constructor(page: Page){
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.checkoutPage = new CheckoutPage(this.page);
        this.orderHistoryPage = new OrderHistoryPage(this.page);
    }

    getLoginPage(){
        return this.loginPage;
    }

    getDashboardPage(){
        return this.dashboardPage;
    }

    getCartPage(){
        return this.cartPage;
    }

    getCheckoutPage(){
        return this.checkoutPage;
    }

    getOrderHistoryPage(){
        return this.orderHistoryPage;
    }
}
// module.exports = {PageObjectManager};