import {test, expect, request} from '@playwright/test';
// import {APIUtils} from '../utils/APIUtils';

const loginPayload = { userEmail: "ssp@gmail.com", userPassword: "Ssp@12345" };
const productPayload = {"orders":[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]}
let loginToken;
let orderId;
// let response;

test.beforeAll(async () => {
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

        //We can also use APIUtils class to create order instead of writing above code. Uncomment below code and comment above code to use APIUtils class.
        //const apiContext = await request.newContext();
        //const apiUtils = new APIUtils(apiContext, loginPayload);
        // response = await apiUtils.createOrder(productPayload);
});


test('Client App Login', async ({page}) => {
    
    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, loginToken);

    //We can use the below code instead of the above code when using APIUtils class to create order. Uncomment below code and comment above code to use APIUtils class.
    // page.addInitScript(value => {
    //     window.localStorage.setItem('token', value);
    // }, response.token);

   await page.goto("https://rahulshettyacademy.com/client/");
 
   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
})