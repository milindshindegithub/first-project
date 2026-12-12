# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\Login.spec.js >> Login CRM app
- Location: tests\Login.spec.js:3:1

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('//input[text()=\'Login\']')

```

# Test source

```ts
  1  | import {test, expect, chromium} from '@playwright/test';
  2  | 
  3  | test("Login CRM app", async() =>{
  4  | 
  5  | const browser = await chromium.launch({headless : false})
  6  | 
  7  | const context = await browser.newContext();
  8  | const page = await context.newPage();
  9  | 
  10 | await page.goto("https://ui.freecrm.com/login");
  11 | 
  12 | await page.locator("#email").fill("prafulp1010@gmail.com");
  13 | await page.locator("#password").fill("Pr@ful0812");
> 14 | await page.locator("//input[text()='Login']").click();
     |                                               ^ Error: locator.click: Target page, context or browser has been closed
  15 | 
  16 | await expect(page).toHaveTitle(/FreeCRM/);
  17 | 
  18 | 
  19 | 
  20 | });
```