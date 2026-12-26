import {expect} from '@playwright/test';
import {customtest} from '../utils/fixtures';

const fakePayloadOrdrs = { data: [], message: "No Orders" };

customtest("Network Response Intercept", async ({authenticatedPage}) => {

    //Browser sends request-> API gives response -> {before actual response renders -> fake the response here}-> Actual response renders on browser

    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/65e9e277a86f8f74dc94caaa", 
        async route => {
            const response = await route.fetch();
            await route.fulfill({response, json: fakePayloadOrdrs});
        }
    );

    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await authenticatedPage.locator(".mt-4").textContent());
    await expect(authenticatedPage.locator(".mt-4")).toBeVisible();


})