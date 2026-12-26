import {test, expect} from '@playwright/test';

const BASE_URL = "https://eventhub.rahulshettyacademy.com";
const USERNAME = "ssp@gmail.com";
const PASSWORD = "Ssp@12345";
const eventName = `Test Event_${Date.now()}`;

async function login(page) {
    await page.goto(BASE_URL);
    await page.getByPlaceholder("you@email.com").fill(USERNAME);
    await page.getByPlaceholder("••••••").fill(PASSWORD);
    await page.locator("#login-btn").click();
    await page.waitForLoadState('networkidle');
}

export function futureDateValue(days) {
    const date = new Date();

    date.setDate(date.getDate() + days);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${year}-${month}-${day}T${hours}:${minutes}`;
}

export function getNumberFromString(str) {
    const seats = str.match(/\d+/)?.[0];
    return seats;
}

test('Event Hub App Login', async ({page}) => {

    await login(page);
    const bol = await page.getByText('Browse Events →', { exact: true }).isVisible();
    expect(bol).toBeTruthy();

    await page.getByRole('button', { name: 'Admin' }).click();
    await page.getByRole('link', {name: "Manage Events"}).first().click();

    await page.locator("#event-title-input").fill(eventName);
    await page.locator("#admin-event-form textarea").fill("This is a test event created by Playwright automation script by Ssp.");
    await page.getByLabel("City").fill("Bangalore");
    await page.getByLabel("Venue").fill("Whitefield");
    await page.getByLabel("Event Date & Time").fill(futureDateValue(5));
    await page.getByLabel("Price ($)").fill("100");
    await page.getByLabel("Total Seats").fill("50");
    await page.locator("#add-event-btn").click();
    await page.waitForLoadState('networkidle');
    await expect(page.getByText("Event created!")).toBeVisible();

    await page.locator("#nav-events").click();
    await page.waitForLoadState('networkidle');
    const eventCards = page.locator("[data-testid='event-card']");
    await expect(eventCards.first()).toBeVisible();
    await expect(eventCards.filter({hasText: eventName})).toBeVisible();
    const seatsAvailable = await page.getByText('50 seats available', { exact: true }).textContent();
    const beforeBooking = getNumberFromString(seatsAvailable);
    console.log(beforeBooking);
    expect(await beforeBooking).toBe("50");

    await eventCards.filter({hasText: eventName}).first().getByRole('link', {name: "Book Now"}).click();
    await expect(page.locator("#ticket-count")).toHaveText("1");
    await page.getByLabel("Full Name").fill("Ssp");
    await page.locator("#customer-email").fill("ssp@gmail.com");
    await page.getByPlaceholder("+91 98765 43210").fill("+91 98765 43210");
    await page.locator(".confirm-booking-btn").click();
    const bookingRef = await page.locator(".booking-ref").first().textContent();
    console.log("Booking Reference:", bookingRef);
    await expect(page.locator(".booking-ref").first()).toBeVisible();

    await page.getByRole('button', { name: 'View My Bookings' }).click();
    const bookingCards = page.locator("#booking-card");
    await bookingCards.first().waitFor();
    await expect(page).toHaveURL(`${BASE_URL}/bookings`);
    await expect(bookingCards.first()).toBeVisible();
    
    const bookingRefText = await bookingCards.first().locator(".booking-ref").textContent();
    console.log("Booking Reference in My Bookings:", bookingRefText);
    expect(bookingRefText?.trim()).toBe(bookingRef?.trim());
    await expect(bookingCards.first().locator(".booking-ref")).toBeVisible();
    const bookingEventName = await page.getByRole('heading', { name: eventName }).textContent();
    console.log("Booking Event Name in My Bookings:", bookingEventName);
    await expect(page.getByRole('heading', { name: eventName })).toHaveText(eventName);

    await page.locator("#nav-events").click();
    await page.waitForLoadState('networkidle');
    const eventCards2 = await page.locator("[data-testid='event-card']");
    await expect(eventCards2.first()).toBeVisible();
    await expect(eventCards2.filter({hasText: eventName})).toBeVisible();

    const seatsAvailableAfter = await page.getByText('49 seats available', { exact: true }).textContent();
    const afterBooking = getNumberFromString(seatsAvailableAfter);
    console.log(afterBooking);
    expect(await afterBooking).toBe("49");
})

//Udemy Code Solution for reference:
// =======================
// import { test, expect } from '@playwright/test';

// const BASE_URL      = 'https://eventhub.rahulshettyacademy.com'
// ── Credentials ────────────────────────────────────────────────────────────────
// const USER_EMAIL    = 'replacewithyourcredentials@gmail.com';// update email and password with your account
// const USER_PASSWORD = 'yourpassword'; 

// ── Helpers ────────────────────────────────────────────────────────────────────
// async function login(page) {
//   await page.goto(`${BASE_URL}/login`);

//   // Located by placeholder
//   await page.getByPlaceholder('you@email.com').fill(USER_EMAIL);

//   // Located by label
//   await page.getByLabel('Password').fill(USER_PASSWORD);

//   // Located by id
//   await page.locator('#login-btn').click();

//   await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
// }


// ── Test ───────────────────────────────────────────────────────────────────────
// test('create event via UI, book it, and verify seat reduction', async ({ page }) => {

//   // ── Step 1: Log in ───────────────────────────────────────────────────────
//   await login(page);

//   // ── Step 2: Create a new event via the admin form ────────────────────────
//   await page.goto(`${BASE_URL}/admin/events`);

//   // Unique title so we can find this exact card later
//   const eventTitle = `Test Event ${Date.now()}`;

//   // Located by id (explicit on the component)
//   await page.locator('#event-title-input').fill(eventTitle);

//   // Description — only textarea in the form
//   await page.locator('#admin-event-form textarea').fill('Playwright test event');

//   // Located by label (Select auto-generates id from label text)
//   await page.getByLabel('City').fill('Test City');
//   await page.getByLabel('Venue').fill('Test Venue');

//   // datetime-local input — located by label
//   await page.getByLabel('Event Date & Time').fill('2027-12-31T10:00');

//   await page.getByLabel('Price ($)').fill('100');
//   await page.getByLabel('Total Seats').fill('50');

//   // Located by id
//   await page.locator('#add-event-btn').click();

//   // Wait for success toast
//   await expect(page.getByText('Event created!')).toBeVisible();

//   console.log(`Created event: "${eventTitle}"`);

//   // ── Step 3: Go to Events page and find the newly created card ─────────────
//   await page.goto(`${BASE_URL}/events`);

//   // Located by data-testid
//   const eventCards = page.getByTestId('event-card');
//   await expect(eventCards.first()).toBeVisible();

//   // Scan all visible event cards for the one matching our created title
//   const targetCard = eventCards.filter({ hasText: eventTitle }).first();
//   await expect(targetCard).toBeVisible({ timeout: 5000 });

//   // Capture seat count before booking
//   const seatsBeforeBooking = parseInt(await targetCard.getByText('seat').first().innerText());
//   console.log(`Seats before booking: ${seatsBeforeBooking}`);

//   // Located by data-testid inside the matched card
//   await targetCard.getByTestId('book-now-btn').click();

//   // ── Step 4: Fill the booking form ────────────────────────────────────────

//   // Quantity defaults to 1 — verify via id
//   const ticketCount = page.locator('#ticket-count');
//   await expect(ticketCount).toHaveText('1');

//   // Located by label
//   await page.getByLabel('Full Name').fill('Test Student');

//   // Located by id
//   await page.locator('#customer-email').fill('test.student@example.com');

//   // Located by placeholder
//   await page.getByPlaceholder('+91 98765 43210').fill('9876543210');

//   // Located by CSS class
//   await page.locator('.confirm-booking-btn').click();

//   // ── Step 5: Verify booking confirmation ──────────────────────────────────

//   // Located by CSS class
//   const bookingRefEl = page.locator('.booking-ref').first();
//   await expect(bookingRefEl).toBeVisible();

//   const bookingRef = (await bookingRefEl.innerText()).trim();
//   expect(bookingRef.charAt(0)).toBe(eventTitle.trim().charAt(0).toUpperCase());

//   console.log(`Booking confirmed. Ref: ${bookingRef}`);

//   // ── Step 6: Verify booking appears in My Bookings ────────────────────────
//   await page.getByRole('link', { name: 'View My Bookings' }).click();
//   await expect(page).toHaveURL(`${BASE_URL}/bookings`);

//   // Located by id
//   const bookingCards = page.locator('#booking-card');
//   await expect(bookingCards.first()).toBeVisible();

//   // Find the card that contains our booking ref (via CSS class inside the card)
//   const matchingCard = bookingCards.filter({ has: page.locator('.booking-ref', { hasText: bookingRef }) });
//   await expect(matchingCard).toBeVisible();

//   // Verify event title also appears in the same card
//   await expect(matchingCard).toContainText(eventTitle);

//   console.log(`Booking card found in My Bookings for ref: ${bookingRef}`);

//   // ── Step 7: Verify seat count reduced on Events page ─────────────────────
//   await page.goto(`${BASE_URL}/events`);
//   await expect(eventCards.first()).toBeVisible();

//   // Find the same event by title
//   const updatedCard       = eventCards.filter({ hasText: eventTitle }).first();
//   await expect(updatedCard).toBeVisible();

//   const seatsAfterBooking = parseInt(await updatedCard.getByText('seat').first().innerText());
//   console.log(`Seats after booking: ${seatsAfterBooking}`);

//   // Booked 1 ticket — count must drop by exactly 1
//   expect(seatsAfterBooking).toBe(seatsBeforeBooking - 1);
// });