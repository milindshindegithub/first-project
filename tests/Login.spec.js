import {test, expect, chromium} from '@playwright/test';
import env from '../env/env.config';

test(" @sanity Login CRM app", async() =>{

const browser = await chromium.launch({headless : false})

const context = await browser.newContext();
const page = await context.newPage();

await page.goto("https://ui.freecrm.com/login");

await page.locator("#email").fill(env.username);
await page.locator("#password").fill(env.password);
await page.locator("//button[text()='Login']").click();

await expect(page).toHaveTitle(/FreeCRM/);



});