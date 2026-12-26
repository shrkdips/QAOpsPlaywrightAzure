import {test, expect, request} from '@playwright/test';
import { customtest } from '../utils/assignment3.fixture';

//Login to the application or create order and verify if the order is created in the History page.

customtest("Fixtures Demo", async ({authenticatedPage, createEvents}) => {
    await authenticatedPage.goto('https://eventhub.rahulshettyacademy.com/login');
    await expect(authenticatedPage.getByText(createEvents.eventId)).toBeVisible();
    
})

// Test case

// eventhub.spec.js
// const { test, expect } = require('../utils/fixturesAssignment.js');

// test('newly created event should appear on the events page', async ({ authenticatedPage, createEvent }) => {
//   await authenticatedPage.goto('https://eventhub.rahulshettyacademy.com/events');
//   await expect(authenticatedPage.getByText(createEvent.title)).toBeVisible();
// })