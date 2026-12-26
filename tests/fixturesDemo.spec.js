import {test, expect, request} from '@playwright/test';
import { customtest } from '../utils/fixtures';

//Login to the application or create order and verify if the order is created in the History page.

customtest("Fixtures Demo", async ({authenticatedPage, createOrder, testDataForFixtures}) => {
    await authenticatedPage.goto('https://rahulshettyacademy.com/client');
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.locator("tbody").waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
    console.log(testDataForFixtures.PRODUCTNAME);
    console.log(testDataForFixtures.USERNAME);
    console.log(testDataForFixtures.PASSWORD);
})