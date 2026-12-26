import {test, expect} from '@playwright/test';

const BASE_URL = "https://eventhub.rahulshettyacademy.com";
const USERNAME = "unName@gmail.com";
const PASSWORD = "pass@123";
const eventName = `Test Event_${Date.now()}`;

async function login(page) {
    await page.goto(`${BASE_URL}/login`);
    await page.getByPlaceholder('you@email.com').fill(USERNAME);
    await page.getByLabel('Password').fill(PASSWORD);
    await page.locator('#login-btn').click();
    await page.waitForLoadState('networkidle');
}

test('Single ticket booking is eligible for refund', async ({page}) => {
    await login(page);
    const bol = await page.getByText('Browse Events →', { exact: true }).isVisible();
    expect(bol).toBeTruthy();
    
    await page.locator("#nav-events").click();
    await page.waitForLoadState('networkidle');
    const eventCards = page.locator("[data-testid='event-card']");
    
    await eventCards.first().locator("[data-testid='book-now-btn']").click();
    await page.getByLabel("Full Name").fill("Ssp");
    await page.locator("#customer-email").fill(USERNAME);
    await page.getByPlaceholder("+91 98765 43210").fill("+91 98765 43210");
    await page.locator(".confirm-booking-btn").click();
    
    await page.getByRole('button', { name: 'View My Bookings' }).click();
    const bookingCards = page.locator("#booking-card");
    await bookingCards.first().waitFor();
    await expect(page).toHaveURL(`${BASE_URL}/bookings`);
    await page.getByRole('button', { name: 'View Details' }).first().click();
    await page.waitForLoadState('networkidle');
    await expect(page.getByRole('heading', { name: 'Booking Information', level: 2 })).toBeVisible();

    const bookingRefLocator = page.locator('.font-mono.font-bold.text-indigo-600.bg-indigo-50.px-3.py-1.rounded-lg.text-sm').first();
    const eventTitleLocator = page.getByRole('heading',{ name: 'Dilli Diwali Mela', level: 1 }).first();
    const bookingRefText = (await bookingRefLocator.innerText()).trim().charAt(0).toUpperCase();
    const eventTitle = (await eventTitleLocator.innerText()).trim().charAt(0).toUpperCase();
    expect(bookingRefText).toBe(eventTitle);

    await page.getByRole('button', { name: 'Check eligibility for refund?' }).click();
    const refundSpinner = page.locator('#refund-spinner');
    await refundSpinner.waitFor();

    // Verify spinner is visible
    await expect(refundSpinner).toBeVisible();

    // Verify spinner disappears within 6 seconds
    await expect(refundSpinner).toBeHidden({ timeout: 6000 });

    await expect(page.locator('#refund-result')).toBeVisible();
    await expect(page.locator('#refund-result strong')).toHaveText('Eligible for refund.');
    await expect(page.locator('#refund-result span')).toHaveText('Eligible for refund. Single-ticket bookings qualify for a full refund.');
})

test('Group ticket booking is NOT eligible for refund', async ({page}) => {
    await login(page);
    const bol = await page.getByText('Browse Events →', { exact: true }).isVisible();
    expect(bol).toBeTruthy();
    
    await page.locator("#nav-events").click();
    await page.waitForLoadState('networkidle');
    const eventCards = page.locator("[data-testid='event-card']");
    
    await eventCards.first().locator("[data-testid='book-now-btn']").click();
    await page.getByRole('button', { name: '+' }).click();
    await page.getByRole('button', { name: '+' }).click();
    await page.getByLabel("Full Name").fill("Ssp");
    await page.locator("#customer-email").fill(USERNAME);
    await page.getByPlaceholder("+91 98765 43210").fill("+91 98765 43210");
    await page.locator(".confirm-booking-btn").click();
    
    await page.getByRole('button', { name: 'View My Bookings' }).click();
    const bookingCards = page.locator("#booking-card");
    await bookingCards.first().waitFor();
    await expect(page).toHaveURL(`${BASE_URL}/bookings`);
    await page.getByRole('button', { name: 'View Details' }).first().click();
    await page.waitForLoadState('networkidle');
    await expect(page.getByRole('heading', { name: 'Booking Information', level: 2 })).toBeVisible();

    const bookingRefLocator = page.locator('.font-mono.font-bold.text-indigo-600.bg-indigo-50.px-3.py-1.rounded-lg.text-sm').first();
    const eventTitleLocator = page.getByRole('heading',{ name: 'Dilli Diwali Mela', level: 1 }).first();
    const bookingRefText = (await bookingRefLocator.innerText()).trim().charAt(0).toUpperCase();
    const eventTitle = (await eventTitleLocator.innerText()).trim().charAt(0).toUpperCase();
    expect(bookingRefText).toBe(eventTitle);

    await page.getByRole('button', { name: 'Check eligibility for refund?' }).click();
    const refundSpinner = page.locator('#refund-spinner');
    await refundSpinner.waitFor();

    // Verify spinner is visible
    await expect(refundSpinner).toBeVisible();

    // Verify spinner disappears within 6 seconds
    await expect(refundSpinner).toBeHidden({ timeout: 6000 });

    await expect(page.locator('#refund-result')).toBeVisible();
    await expect(page.locator('#refund-result strong')).toHaveText('Not eligible for refund.');
    await expect(page.locator('#refund-result span')).toHaveText('Not eligible for refund. Group bookings (3 tickets) are non-refundable.');
})

//Udemy Code Solution for reference:
// import { test, expect } from '@playwright/test';

// const BASE_URL   = 'https://eventhub.rahulshettyacademy.com';

// // Change these to match a registered account in your local sandbox
// const GMAIL_USER = { email: 'rahulshetty1@gmail.com', password: 'Magiclife1!' };

// async function loginAndGoToBooking(page) {
//   await page.goto(`${BASE_URL}/login`);
//   await page.getByLabel('Email').fill(GMAIL_USER.email);
//   await page.getByPlaceholder('••••••').fill(GMAIL_USER.password);
//   await page.locator('#login-btn').click();
//   await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
// }

// // ── Test 1: 1 ticket → eligible ───────────────────────────────────────────────
// test('refund eligible for single ticket booking', async ({ page }) => {
//   await loginAndGoToBooking(page);

//   // Book event with 1 ticket via UI
//   await page.goto(`${BASE_URL}/events`);
//   await page.getByTestId('event-card').first().getByTestId('book-now-btn').click();


//   await page.getByLabel('Full Name').fill('Test User');
//   await page.locator('#customer-email').fill(GMAIL_USER.email);
//   await page.getByPlaceholder('+91 98765 43210').fill('9999999999');
//   await page.locator('.confirm-booking-btn').click();

//   // Navigate to booking detail
//   await page.getByRole('link', { name: 'View My Bookings' }).click();
//   await expect(page).toHaveURL(`${BASE_URL}/bookings`);
//   await page.getByRole('link', { name: 'View Details' }).first().click();
//   await expect(page.getByText('Booking Information')).toBeVisible();

//   // Validate booking ref first letter matches event name first letter
//   const bookingRef = await page.locator('span.font-mono.font-bold').innerText();
//   const eventTitle = await page.locator('h1').innerText();
//   expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));

//   await page.locator('#check-refund-btn').click();

//   // Spinner must appear immediately
//   await expect(page.locator('#refund-spinner')).toBeVisible();

//   // Wait for spinner to disappear after 4s
//   await expect(page.locator('#refund-spinner')).not.toBeVisible({ timeout: 6000 });

//   // Validate eligible message
//   const result = page.locator('#refund-result');
//   await expect(result).toBeVisible();
//   await expect(result).toContainText('Eligible for refund');
//   await expect(result).toContainText('Single-ticket bookings qualify for a full refund');
// });

// // ── Test 2: 3 tickets → not eligible ─────────────────────────────────────────
// test('refund not eligible for group ticket booking', async ({ page }) => {
//   await loginAndGoToBooking(page);

//   // Book event with 3 tickets via UI
//   await page.goto(`${BASE_URL}/events`);
//   await page.getByTestId('event-card').first().getByTestId('book-now-btn').click();


//   // Increase quantity to 3
//   await page.locator('button:has-text("+")').click();
//   await page.locator('button:has-text("+")').click();

//   await page.getByLabel('Full Name').fill('Test User');
//   await page.locator('#customer-email').fill(GMAIL_USER.email);
//   await page.getByPlaceholder('+91 98765 43210').fill('9999999999');
//   await page.locator('.confirm-booking-btn').click();

//   // Navigate to booking detail
//   await page.getByRole('link', { name: 'View My Bookings' }).click();
//   await expect(page).toHaveURL(`${BASE_URL}/bookings`);
//   await page.getByRole('link', { name: 'View Details' }).first().click();
//   await expect(page.getByText('Booking Information')).toBeVisible();

//   // Validate booking ref first letter matches event name first letter
//   const bookingRef = await page.locator('span.font-mono.font-bold').innerText();
//   const eventTitle = await page.locator('h1').innerText();
//   expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));

//   await page.locator('#check-refund-btn').click();

//   // Spinner must appear immediately
//   await expect(page.locator('#refund-spinner')).toBeVisible();

//   // Wait for spinner to disappear after 4s
//   await expect(page.locator('#refund-spinner')).not.toBeVisible({ timeout: 6000 });

//   // Validate ineligible message
//   const result = page.locator('#refund-result');
//   await expect(result).toBeVisible();
//   await expect(result).toContainText('Not eligible for refund');
//   await expect(result).toContainText('Group bookings (3 tickets) are non-refundable');
// });