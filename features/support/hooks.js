const { After, Before } = require('@cucumber/cucumber')
const playwright = require('@playwright/test');
const { AfterStep, BeforeStep, Status } = require('@cucumber/cucumber')
const { PageObjectManager } = require('../../PAGE_OBJECT_MODEL/PageObjectManager');

Before(async function () {
  const browser = await playwright.chromium.launch({headless:false});
  const context = await browser.newContext();
  this.page = await context.newPage();
  this.pageObjectManager = new PageObjectManager(this.page);
})

BeforeStep({ tags: '@foo' }, function () {
  // This hook will be executed before all steps in a scenario with tag @foo
})

AfterStep(async function ({ result }) {
  // This hook will be executed after all steps, and take a screenshot on step failure
  if (result.status === Status.FAILED) {
    await this.page.screenshot({path: 'screenshot1.png'});
  }
})

After(function () {
  console.log("Last Execution!")
})