const { test: base, expect, request } = require('@playwright/test');

const BASE_URL = "https://eventhub.rahulshettyacademy.com/login";
const USERNAME = "ssp@gmail.com";
const PASSWORD = "Ssp@12345";
let eventId;
let loginToken;

const loginPayload = { userEmail: "ssp@gmail.com", userPassword: "Ssp@12345" };

exports.customtest = base.extend({
    authenticatedPage: async ({ page }, use) => {
    await page.goto(BASE_URL);
    await page.getByPlaceholder("you@email.com").fill(USERNAME);
    await page.locator("#password").fill(PASSWORD);
    await page.locator("#login-btn").click();
    await page.waitForLoadState('networkidle');
    await page.locator("#nav-events").click();
    await page.waitForLoadState('networkidle');
    await use(page);
    },

    createEvents: async ({}, use)=>{
        const requestContext = await request.newContext();
            const loginResponseYahoo = await requestContext.post(`https://api.eventhub.rahulshettyacademy.com/api/auth/login`,
                {data: loginPayload});
                expect(loginResponseYahoo.ok()).toBeTruthy();
                const yahooLoginResponseJson = await loginResponseYahoo.json();
                loginToken = yahooLoginResponseJson.token;
                console.log("Login Token: ", loginToken);
            
            const createEvents = await requestContext.post('https://api.eventhub.rahulshettyacademy.com/api/events',
            {
            headers: { Authorization: `Bearer ${loginToken}` },
            data: {
            "title": "Ssp Summit 2026",
            "description": "A premier technology conference.",
            "category": "Conference",
            "venue": "Bangalore International Centre",
            "city": "Bangalore",
            "eventDate": "2026-06-15T09:00:00.000Z",
            "price": 2500,
            "totalSeats": 1000,
            "imageUrl": "https://example.com/banner.jpg"
            },
        });
        const createEventsResponseJson = await createEvents.json();
        eventId = createEventsResponseJson.orders[0];
        console.log("Event ID: ", eventId);
        await use({loginToken, eventId});
        },
});

//instructor reference code:
// fixtures.js
// const base = require('@playwright/test');
// const { expect } = base;

// const LOGIN_URL = 'https://eventhub.rahulshettyacademy.com/login';
// const API_BASE_URL = 'https://api.eventhub.rahulshettyacademy.com';

// const credentials = {
//   email: 'rahulshetty1@yahoo.com',
//   password: 'Magiclife1!',
// };

// exports.test = base.test.extend({

//   // Task 1: UI login fixture — returns an already-authenticated page
//   authenticatedPage: async ({ browser }, use) => {
//     const context = await browser.newContext();
//     const page = await context.newPage();

//     await page.goto(LOGIN_URL);
//     await page.locator('#email').fill(credentials.email);
//     await page.locator('#password').fill(credentials.password);
//     await page.getByRole('button', { name: 'Sign In' }).click();
//     await expect(page.getByText('Featured Events')).toBeVisible();

//     await use(page);
//     await context.close();
//   },

//   // Task 2: API event-creation fixture — returns the created event's data
//   createEvent: async ({ playwright }, use) => {
//     const apiContext = await playwright.request.newContext({ baseURL: API_BASE_URL });

//     // confirmed response shape: { success, token, user: { id, email } }
//     const loginRes = await apiContext.post('/api/auth/login', { data: credentials });
//     const loginBody = await loginRes.json();
//     const token = loginBody.token;

//     const eventPayload = {
//       title: `Automation Test Event ${Date.now()}`,
//       description: 'Created by an automated Playwright fixture for testing.',
//       category: 'Conference',
//       venue: 'Bangalore International Centre',
//       city: 'Bangalore',
//       eventDate: '2026-09-15T09:00:00.000Z',
//       price: 1500,
//       totalSeats: 500,
//       imageUrl: 'https://example.com/images/automation-event.jpg',
//     };

//     const createRes = await apiContext.post('/api/events', {
//       data: eventPayload,
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     const body = await createRes.json();
//     const event = body.data; // event object is nested under "data"

//     await use(event);

//     // teardown — clean up the event after the test finishes
//     await apiContext.delete(`/api/events/${event.id}`, {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     await apiContext.dispose();
//   },
// });

// exports.expect = expect;