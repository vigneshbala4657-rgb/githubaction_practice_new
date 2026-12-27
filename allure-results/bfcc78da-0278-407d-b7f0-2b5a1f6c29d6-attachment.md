# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MultipleTabPage.spec.ts >> multiple tab >> Multiple tabs
- Location: tests\MultipleTabPage.spec.ts:5:9

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('.text').filter({ hasText: 'Browser Windows' })
    - locator resolved to <span class="text">Browser Windows</span>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <iframe width="970" height="250" tabindex="0" scrolling="no" marginwidth="0" frameborder="0" marginheight="0" data-load-complete="true" aria-label="Advertisement" title="3rd party ad content" data-google-container-id="1" allow="private-state-token-redemption" id="google_ads_iframe_/21849154601,22343295815/Ad.Plus-970x250-2_0" name="google_ads_iframe_/21849154601,22343295815/Ad.Plus-970x250-2_0"></iframe> from <div class="col-12 mt-4 col-md-6 col-xl-7">…</div> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <iframe width="970" height="250" tabindex="0" scrolling="no" marginwidth="0" frameborder="0" marginheight="0" data-load-complete="true" aria-label="Advertisement" title="3rd party ad content" data-google-container-id="1" allow="private-state-token-redemption" id="google_ads_iframe_/21849154601,22343295815/Ad.Plus-970x250-2_0" name="google_ads_iframe_/21849154601,22343295815/Ad.Plus-970x250-2_0"></iframe> from <div class="col-12 mt-4 col-md-6 col-xl-7">…</div> subtree intercepts pointer events
    - retrying click action
      - waiting 100ms
    11 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <iframe width="970" height="250" tabindex="0" scrolling="no" marginwidth="0" frameborder="0" marginheight="0" data-load-complete="true" aria-label="Advertisement" title="3rd party ad content" data-google-container-id="1" allow="private-state-token-redemption" id="google_ads_iframe_/21849154601,22343295815/Ad.Plus-970x250-2_0" name="google_ads_iframe_/21849154601,22343295815/Ad.Plus-970x250-2_0"></iframe> from <div class="col-12 mt-4 col-md-6 col-xl-7">…</div> subtree intercepts pointer events
     - retrying click action
       - waiting 500ms
    - waiting for element to be visible, enabled and stable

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
  9  |     readonly newTabButton:Locator;
  10 | 
  11 |     newTab!:Page;
  12 | 
  13 |     constructor(page:Page)
  14 |     {
  15 |         this.page=page;
  16 |         this.selectElementsOption=page.locator(".card-body").filter({hasText:"Elements"});
  17 |         this.alertsmenu=page.locator(".header-text").filter({hasText:"Alerts, Frame & Windows"});
  18 |         this.browserwindows=page.locator(".text").filter({hasText:"Browser Windows"});
  19 |         this.newTabButton = page.getByRole("button",{name:'New Tab'});
  20 |         //this.verifyText=page.getByText("This is a sample pages1234",{exact:true});
  21 |     }
  22 |      async DemoqaNavigation():Promise<void>
  23 |     {
  24 |         await this.page.goto("https://demoqa.com",{timeout:200000});
  25 |         
  26 |     }
  27 | 
  28 |     async ElementsOption():Promise<void>{
  29 |           
  30 |         await this.selectElementsOption.click();
  31 |     }
  32 |     async WindowsSubMenu():Promise<void>{
  33 |         await this.alertsmenu.scrollIntoViewIfNeeded();
  34 |         await this.alertsmenu.click();
> 35 |         await this.browserwindows.click();
     |                                   ^ Error: locator.click: Target page, context or browser has been closed
  36 |     }
  37 | 
  38 |     async clickNewTab():Promise<void>
  39 |     {
  40 |         [this.newTab]= await Promise.all([this.page.waitForEvent('popup'),this.newTabButton.click()])
  41 |     }
  42 | 
  43 |     textContentNewTab():Locator{
  44 |         return this.newTab.getByText("This is a sample page",{exact:true});
  45 |     }
  46 | 
  47 | }
  48 | 
  49 | 
  50 | 
```