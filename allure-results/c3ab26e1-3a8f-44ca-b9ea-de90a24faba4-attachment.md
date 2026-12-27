# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demoGuruPage.spec.ts >> Demo guru page >> Accessing table elements
- Location: tests\demoGuruPage.spec.ts:5:8

# Error details

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "https://demo.guru99.com/test/web-table-element.php", waiting until "load"

```

# Test source

```ts
  1  | import {Page,Locator} from "@playwright/test";
  2  | 
  3  | export class DemoGuruPage{
  4  |     readonly page:Page;
  5  |     readonly tableselection:Locator
  6  | 
  7  |     constructor(page:Page)
  8  |     {
  9  |         this.page=page;
  10 |         this.tableselection = page.locator('//tr[.//td[normalize-space()="Kwality"]]');
  11 |     }
  12 | 
  13 |     async navigateToDemoGuru():Promise<void>
  14 |     {
> 15 |         await this.page.goto("https://demo.guru99.com/test/web-table-element.php");
     |                         ^ Error: page.goto: Target page, context or browser has been closed
  16 |     }
  17 | 
  18 |     async tableSelection():Promise<void>
  19 |     {
  20 |         await this.tableselection.click();
  21 |     }
  22 | }
  23 | 
  24 | 
```