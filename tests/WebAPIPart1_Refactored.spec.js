import {expect} from '@playwright/test';
import {customtest} from '../utils/fixtures';

//Fixtures & Pageobject

//create order is success
customtest('@API Place the order', async ({page, createOrder}) => {
    
    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, createOrder.loginToken);

   await page.goto("https://rahulshettyacademy.com/client/");
   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = page.locator("tbody tr");
 
    await page.locator('tbody tr').filter({hasText: creatOrder.orderId}).getByRole("button", {name: "View"}).click();
   
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(creatOrder.orderId.includes(orderIdDetails)).toBeTruthy();
})