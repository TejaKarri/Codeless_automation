import { Given, When, Then } from '@cucumber/cucumber';
import { chromium, Browser } from 'playwright';


Given(`I open Google homepage`, async() => {
    let browser = await chromium.launch({ headless: false });
    let page = await browser.newPage();
    await page.goto('https://www.google.com')
});