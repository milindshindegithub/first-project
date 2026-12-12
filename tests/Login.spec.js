import {test, expect, chromium} from '@playwright/test';

test("Login CRM app", async() =>{

const browser = await chromium.launch({headless : false})

const context = await browser.newContext();
const page = await context.newPage();

await page.goto("https://ui.freecrm.com/login");

await page.locator("#email").fill("prafulp1010@gmail.com");
await page.locator("#password").fill("Pr@ful0812");
await page.locator("//button[text()='Login']").click();

await expect(page).toHaveTitle(/FreeCRM/);



});