import { test, expect } from "@playwright/test";

test('Browser Context Playwright Test', async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://playwright.dev/');
});

test('Page Playwright Test', async ({page}) => {
    await page.goto('https://google.com/');
    await expect(page).toHaveTitle('Google');
});