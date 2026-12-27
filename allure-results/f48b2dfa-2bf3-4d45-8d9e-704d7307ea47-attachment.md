# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MultipleTabPage.spec.ts >> multiple tab >> Multiple tabs
- Location: tests\MultipleTabPage.spec.ts:5:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://demoqa.com/", waiting until "load"

```

# Test source

```ts
  1  | import {Page,Locator} from "@playwright/test"
  2  | 
  3  | export class MultipleTab
  4  | {
  5  |     readonly page:Page;
  6  |     readonly selectElementsOption:Locator;
  7  |     readonly alertsmenu:Locator;
  8  |     readonly browserwindows:Locator;
  9  | 
  10 |     constructor(page:Page)
  11 |     {
  12 |         this.page=page;
  13 |         this.selectElementsOption=page.locator(".card-body").filter({hasText:"Elements"});
  14 |         this.alertsmenu=page.locator(".pr-1").filter({hasText:"Alerts, Frame & Windows"});
  15 |         this.browserwindows=page.locator(".text").filter({hasText:"Browser Windows"});
  16 | 
  17 |     }
  18 |      async DemoqaNavigation():Promise<void>
  19 |     {
> 20 |         await this.page.goto("https://demoqa.com",{timeout:200000});
     |                         ^ Error: page.goto: Test timeout of 30000ms exceeded.
  21 |     }
  22 | 
  23 |     async ElementsOption():Promise<void>{
  24 |           
  25 |         await this.selectElementsOption.click();
  26 |     }
  27 |     async WindowsSubMenu():Promise<void>{
  28 |         await this.alertsmenu.scrollIntoViewIfNeeded();
  29 |         await this.alertsmenu.click();
  30 |         await this.browserwindows.click();
  31 |     }
  32 | 
  33 | }
  34 | 
  35 | 
  36 | 
```