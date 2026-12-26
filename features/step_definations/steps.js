const { Given, When, Then } = require('@cucumber/cucumber')
const {expect} = require('@playwright/test');

Given('login to ecommerce application with {string} and {string}', {timeout:100*1000}, async function (username, password) {
 
  this.loginPage = this.pageObjectManager.getLoginPage();
  await this.loginPage.landingPage();
  await this.loginPage.validLogin(username, password);
});

When('Add {string} item to cart', async function (productName) {
  this.dashboardPage = this.pageObjectManager.getDashboardPage();
  await this.dashboardPage.searchProductsAndAddToCart(productName);
});

Then('Verify {string} is displayed in the cart', async function (addedItem) {
  this.cartPage = this.pageObjectManager.getCartPage();
   await this.dashboardPage.navigateToCartPage();
   expect(this.cartPage.cartItemToBeVisible).toBeTruthy();
   await this.cartPage.clickOnCheckoutButton();
});

When('Enter valid details and place order', async function () {
  await this.page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });
   const dropdown = this.page.locator(".ta-results");
   await dropdown.waitFor();
   const optionsCount = await dropdown.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) {
      const text = await dropdown.locator("button").nth(i).textContent();
      if (text === " India") {
         await dropdown.locator("button").nth(i).click();
         break;
      }
   }
 
   expect(this.page.locator(".user__name [type='text']").first()).toHaveText("ssp@gmail.com");
   await this.page.locator(".action__submit").click();
});

Then('Verify order is displayed in the order history page', async function () {
  const orderId = await this.page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderId);
 
   await this.page.locator("button[routerlink*='myorders']").click();
   await this.page.locator("tbody").waitFor();
   const rows = await this.page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await this.page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
});

Given('login to Ecommerce2 application with {string} and {string}', async function (username, password) {
  const userName = this.page.locator("#username");
  const passWord = this.page.locator("#password");
  const signButton = this.page.locator("#signInBtn");
  
  await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  console.log(await this.page.title());
  await userName.fill(username);
  await passWord.fill(password);
  await signButton.click();
});

Then('Verify error message is displayed', async function () {
  console.log(await this.page.locator("[style*='block']").textContent());
  await expect(this.page.locator("[style*='block']")).toContainText('Incorrect username/password.');
});