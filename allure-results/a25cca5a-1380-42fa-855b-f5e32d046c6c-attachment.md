# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Demo_Site\playLab.spec.ts >> playlab >> login playlab
- Location: tests\Demo_Site\playLab.spec.ts:4:9

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('button', { name: 'Login' })
    - waiting for "https://playwrightlab.github.io/login.html" navigation to finish...
    - navigated to "https://playwrightlab.github.io/login.html"

```

# Test source

```ts
  1  | import {test,expect} from "@playwright/test";
  2  | 
  3  | test.describe("playlab",()=>{
  4  |     test("login playlab",async({page})=>{
  5  |         await page.goto("https://playwrightlab.github.io/index.html");
> 6  |         await page.getByRole("button",{name:'Login'}).click();
     |                                                       ^ Error: locator.click: Target page, context or browser has been closed
  7  |         await page.getByRole("textbox",{name:'email'}).fill("test@playlab.com");
  8  |         await page.getByRole("textbox",{name:'password'}).fill("Password123");
  9  |         await page.getByRole("button",{name:'Sign In'}).click();
  10 |         await expect(page.getByText("Dashboard")).toBeVisible();
  11 |     })
  12 | })
```