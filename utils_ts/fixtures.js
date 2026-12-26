 const { test: base, expect } = require('@playwright/test');

const loginPayload = { userEmail: "ssp@gmail.com", userPassword: "Ssp@12345" };
const productPayload = {"orders":[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]}
let loginToken;
let orderId;

const BASE_URL = "https://eventhub.rahulshettyacademy.com/login";
const USERNAME = "ssp@gmail.com";
const PASSWORD = "Ssp@12345";

// exports.customtest = base.test.extend ({
exports.customtest = base.extend({
    authenticatedPage: async ({ page }, use) => {
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("ssp@gmail.com");
    await page.locator("#userPassword").fill("Ssp@12345");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');

    await use(page);
    //tear down
    //close dbconnections
    // await context.close();
    },

    createOrder: async ({}, use)=>{
        const requestContext = await request.newContext();
            const loginResponse = await requestContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
                {data: loginPayload});
                expect(loginResponse.ok()).toBeTruthy();
                const loginResponseJson = await loginResponse.json();
                loginToken = loginResponseJson.token;
                console.log("Login Token: ", loginToken);
        
                const createOrderResponse = await requestContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',
                {
                    data: productPayload,
                    headers: {
                        'Authorization': loginToken,
                        'Content-Type': 'application/json'
                    }
                });
                const createOrderResponseJson = await createOrderResponse.json();
                orderId = createOrderResponseJson.orders[0];
                console.log("Order ID: ", orderId);
                await use({loginToken, orderId});
    },

    testDataForFixtures: { //no need to use "use" property here as JavaScript objects will be treated as fixtures. We can directly call it like, (testDataForFixtures.PRODUCTNAME)
        PRODUCTNAME: 'ZARA COAT 3',
        USERNAME: "unName@gmail.com",
        PASSWORD: "pass@123"
    },

    eventLoginPage: async({page}, use) => {
    await page.goto(BASE_URL);
    await page.getByPlaceholder("you@email.com").fill(USERNAME);
    await page.getByPlaceholder("••••••").fill(PASSWORD);
    await page.locator("#login-btn").click();
    await page.waitForLoadState('networkidle');
    await use(page);
    },
});