import {test, expect} from '@playwright/test';
import {customtest} from '../utils_ts/test-base';
import { PageObjectManager } from '../PAGE_OBJECT_MODEL_TS/PageObjectManager';
const testdata = JSON.parse(JSON.stringify(require('../utils/Client_EndToEndFlow_PO.testData.json')));


// test.describe.configure({mode: 'serial'}); -> if there are 3 tests then all the tests will be dependant on each other, if the 1st test fails then other tests won't execute.
// test.describe.configure({mode: 'parallel'}); -> all tests in this file will run parallely.
// npx playwright test --grep=@Web
for(const data of testdata){
   test(`Client App Login ${data.productName}`, async ({page}) => {

   const pageObjectManager = new PageObjectManager(page);
   const loginPage = pageObjectManager.getLoginPage();
   const dashboardPage = pageObjectManager.getDashboardPage();
   const cartPage = pageObjectManager.getCartPage();
   const checkoutPage = pageObjectManager.getCheckoutPage();
   const orderHistoryPage = pageObjectManager.getOrderHistoryPage();

   await loginPage.landingPage();
   await loginPage.validLogin(data.username, data.password);

   await dashboardPage.searchProductsAndAddToCart(data.productName);
   await dashboardPage.navigateToCartPage();
 
   
   expect(cartPage.cartItemToBeVisible).toBeTruthy();
   await cartPage.clickOnCheckoutButton();
 
   // await checkoutPage.selectCountry();
   // expect(page.locator(".user__name [type='text']").first()).toHaveText(data.username);
   // await checkoutPage.clickOnPlaceOrderButton();

   // await expect(page.locator(".hero-primary").toHaveText(" Thankyou for the order. "));
   // console.log(await orderHistoryPage.getOrderId());
 
   // await orderHistoryPage.clickOnOrderHeaderLink();
   // orderHistoryPage,clickOnFirstOrderAndVerifyOrderId();
   });
}

customtest("@Web Client App Login", async ({page, testDataForProducts}) => {

   const pageObjectManager = new PageObjectManager(page);
   const loginPage = pageObjectManager.getLoginPage();
   const dashboardPage = pageObjectManager.getDashboardPage();
   const cartPage = pageObjectManager.getCartPage();
   const checkoutPage = pageObjectManager.getCheckoutPage();
   const orderHistoryPage = pageObjectManager.getOrderHistoryPage();

   await loginPage.landingPage();
   await loginPage.validLogin(testDataForProducts.username, testDataForProducts.password);

   await dashboardPage.searchProductsAndAddToCart(testDataForProducts.productName);
   await dashboardPage.navigateToCartPage();
 
   
   expect(cartPage.cartItemToBeVisible).toBeTruthy();
   await cartPage.clickOnCheckoutButton();
   });