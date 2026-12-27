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
Error: locator.scrollIntoViewIfNeeded: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.pr-1').filter({ hasText: 'Alerts, Frame & Windows' })

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link [ref=e4] [cursor=pointer]:
      - /url: https://demoqa.com
  - generic [ref=e8]:
    - generic [ref=e11]:
      - generic [ref=e12]:
        - generic [ref=e13] [cursor=pointer]: Elements
        - list [ref=e25]:
          - listitem [ref=e26] [cursor=pointer]:
            - link "Text Box" [ref=e27]:
              - /url: /text-box
          - listitem [ref=e30] [cursor=pointer]:
            - link "Check Box" [ref=e31]:
              - /url: /checkbox
          - listitem [ref=e34] [cursor=pointer]:
            - link "Radio Button" [ref=e35]:
              - /url: /radio-button
          - listitem [ref=e38] [cursor=pointer]:
            - link "Web Tables" [ref=e39]:
              - /url: /webtables
          - listitem [ref=e42] [cursor=pointer]:
            - link "Buttons" [ref=e43]:
              - /url: /buttons
          - listitem [ref=e46] [cursor=pointer]:
            - link "Links" [ref=e47]:
              - /url: /links
          - listitem [ref=e50] [cursor=pointer]:
            - link "Broken Links - Images" [ref=e51]:
              - /url: /broken
          - listitem [ref=e54] [cursor=pointer]:
            - link "Upload and Download" [ref=e55]:
              - /url: /upload-download
          - listitem [ref=e58] [cursor=pointer]:
            - link "Dynamic Properties" [ref=e59]:
              - /url: /dynamic-properties
      - generic [ref=e62]: Forms
      - generic [ref=e75]: Alerts, Frame & Windows
      - generic [ref=e87]: Widgets
      - generic [ref=e100]: Interactions
      - generic [ref=e112]: Book Store Application
    - generic [ref=e124]: Please select an item from left to start practice.
  - contentinfo [ref=e131]:
    - generic [ref=e132]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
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
  20 |         await this.page.goto("https://demoqa.com",{timeout:200000});
  21 |     }
  22 | 
  23 |     async ElementsOption():Promise<void>{
  24 |           
  25 |         await this.selectElementsOption.click();
  26 |     }
  27 |     async WindowsSubMenu():Promise<void>{
> 28 |         await this.alertsmenu.scrollIntoViewIfNeeded();
     |                               ^ Error: locator.scrollIntoViewIfNeeded: Test timeout of 30000ms exceeded.
  29 |         await this.alertsmenu.click();
  30 |         await this.browserwindows.click();
  31 |     }
  32 | 
  33 | }
  34 | 
  35 | 
  36 | 
```