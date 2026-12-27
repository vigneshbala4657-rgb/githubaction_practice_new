# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MultipleTabPage.spec.ts >> multiple tab >> New Window handle
- Location: tests\MultipleTabPage.spec.ts:15:9

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'New Window' }) resolved to 2 elements:
    1) <button type="button" id="windowButton" class="mt-4 btn btn-primary">New Window</button> aka getByRole('button', { name: 'New Window', exact: true })
    2) <button type="button" class="btn btn-primary" id="messageWindowButton">New Window Message</button> aka getByRole('button', { name: 'New Window Message' })

Call log:
  - waiting for getByRole('button', { name: 'New Window' })

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link [ref=e4] [cursor=pointer]:
      - /url: https://demoqa.com
  - generic [ref=e8]:
    - generic [ref=e11]:
      - generic [ref=e12]: Elements
      - generic [ref=e24]: Forms
      - generic [ref=e37]:
        - generic [ref=e38] [cursor=pointer]: Alerts, Frame & Windows
        - list [ref=e50]:
          - listitem [ref=e51] [cursor=pointer]:
            - link "Browser Windows" [active] [ref=e52]:
              - /url: /browser-windows
          - listitem [ref=e55] [cursor=pointer]:
            - link "Alerts" [ref=e56]:
              - /url: /alerts
          - listitem [ref=e59] [cursor=pointer]:
            - link "Frames" [ref=e60]:
              - /url: /frames
          - listitem [ref=e63] [cursor=pointer]:
            - link "Nested Frames" [ref=e64]:
              - /url: /nestedframes
          - listitem [ref=e67] [cursor=pointer]:
            - link "Modal Dialogs" [ref=e68]:
              - /url: /modal-dialogs
      - generic [ref=e71]: Widgets
      - generic [ref=e84]: Interactions
      - generic [ref=e96]: Book Store Application
    - generic [ref=e108]:
      - generic [ref=e109]:
        - heading "Browser Windows" [level=1] [ref=e110]
        - button "New Tab" [ref=e112] [cursor=pointer]
        - button "New Window" [ref=e114] [cursor=pointer]
        - button "New Window Message" [ref=e116] [cursor=pointer]
      - iframe [ref=e120]:
        - generic [ref=f5e2]:
          - link [ref=f5e4] [cursor=pointer]:
            - /url: https://adclick.g.doubleclick.net/pcs/click?xai=AKAOjsvZxSLUogo8NwIvzC0KXaCpuxO6aTpcA60TghpQKHYnpy9dDM854EJs4gioQsYJptbVhsXncBQ_0bHQ-iGbTO7uoCQ6FSqmEzi1z9pBzcTxZ8oe6RoKPXhzBJlOY692ky1TBqhhwJadMq6GtRFvsru_tZlwSmu9KDoTdEAAwL8hs-q8RgncOcmq_UoricfkTxtpknNYsKWWf1LQ68IfxWQZ3TrJePb0xOXFx0dqB_RFNHlNZA1KnrwP3ZNqueirCzFPeXOv9WYE6vetxX-_nhIbE6SHYJXuYbwKQKqjJyLOfXNLd5LKXf9HeKShgeROkCFClH4I2Qaet8-Lsz0iKvCTfyS1JNKW4giy_H162uUODn6oZC-yV1e83RSmqn75C335CfztD9io1Q9gLb1fdxOqvopG6aV4DY1pxj5ZxmwPrfIu5rhY7AKf7l3SYUyIyu7jxkfru5FZFuE4ankGTjCfI6VmesyKObTY_TDO7HRFqs_EmOcanIZ5mB-1LsWD5oNli4u9upDCQv1sYvQo1XtU4uTH9k-3xS-sFjh_KRgIckDiLCsr3m1A_oL7NJWo-reClCN27fvG-YJ6ML08iOf1hS9zi8kXedd8vD3NP9ul7MOzrkSamA-277nXFwQGiILbTbQ_D1rm306Z1C0_MGdCVlz1DIa_yzt6Tek8xZwLiYdLk2pFrPaqjK9FjkDIZEAJvtQMG5KiUBOzgeDn2WdxMiKjAixbn5sPImqjW4gmMCwsXvdMhfi0Iy1bY7O9mu7GZzdz6-r-7nNW3v9SFVzqMjmJvVWvk-zW4ufNoV9qtCj8yfVISKGHlr9FXHIStiXyPrM6GjieLcIk7tEkSYHih1tnwjF54P2cTWns9q9HFKGPXcynC4bISINo-TBljXqX-ccRDJe6vBZ8hog_JH42W1q8qZhb0vIhxixU79RCQC762X5rCs5HJLZ4v2Cu8Cs8id7odK1bqxjm8wVYysiEhldy9uduBHC5pyMWYqax-gAITWGhESJyNLXdyqeVbyoylZfbKsJdBQCCgefbHxK9_ESw8Lfiin_Jot05Vt7AtGtxSs8W_qLZmv5Z1lLBzOW6MJmZ3eviJQFgrjikULnRGqTV7iMz3nm1wCVo3RRn9OMVh9gLuOps0p4Nj0fUbFVgQnIzQrsIi3wvKWs0aqCOhz3cLWD72zuJMbBTAw6B4n-zUodSfeR7d3bVuyRrt9jmGYTyTilPhl6VCOXKaNWxQQp2E-Hxlbz8RP8x_oq2WcKfwTz45zis7aqarFvruusCsKcOw5HwGfSOE22QFb_eqVUdRLSQUT1bcuuaDJzjE-BEMDjyJb4d1hCm7SKLEl823yQOvFfNQQ9XzPhLdp_AlhwJvOeTZFQSrEyONpEObarUJF-Y6eeDCBF_X_1fAasMbTgrMU1AtikzwowmpZsaNnlkGZixocOkY4ceA2HtekMUwcR4S8uElEP-0TfJrySQ7kgjQYCPSEAJMKMKB4DaOIgo732CnVVL1bdeAw1zr_vKafCHQUAyzsyPytM_4jl6ZtnJHgfqC8KHmkUA1nNZT8Mni2K-WPIBElYZh5i-kZHeKuK7iT9iXJjWbKDEX0osGc5fCNCyAcPOO1hcnzAVMGJnr13ewlaypWkeUAQjD-Gg6q0ncEpChWovxxVfH6VxIDigr4DV5Kucikmdx54xPpm0bxavg5DDJz6Z-BaY2s-WJOok7N1OolItrzeBeXs0nTJiBi5Cl6zERRlvJUF6nSNP15HrAqNEIihLltpjm_gb_BP8l5OOGfdIutMJhcBwWM87WY7SfpUwATkw-NhCU2k3BtVfFpZAH8uDoy71EEpE6IMB7UQfT7P-YV6aWR1t3qxU2ayyzG_NhSbrqiKDZIPZ9Gqs76mLfF-EJX_osYGTUkDei-iKBEjhB0hHoEiTz_lyhL7EFOJl9QS4x1OI_20ChXkFwVk4e7-AOurAmehj19u5eCaYMWF9zeIkEt_rQJzHrYar_OUC2FDegYd3LthZmfTJLC78&sai=AMfl-YSqexzn0M7SOkFB18KstB7pRlcNlOq8lV3VyRwvXiREhyjwg8ncMPhDtQ8qlrg9HiX0eF9ai_1DTf3CM0thnFV00KFBdh3W5UHzHaxJnbs_bP0nGb5rKSLqJzEa5By2qPNpogPzd0heSXK0W804w1Y1zPxtvbFlActR6ARGvRPpqiDC29cIh6E0lmddpDN52GPDXPC43VHLR5vTD0TQyxRT_tFXn3aaOtUEyfXxwHEVcCBs9Ue0ZpKT3N6hEkd5ZBHs26GuzEixPo81RTAjc221SH-6VaXyt9xbJCtn7U_ti0KJtgk1DfrI3S1MT0owWZEUHcTGg0k-Grf6EqGtCNtqzoe6EOFAYdCiAfF9mKZzE02acX2B-VOl04r4AFumC100RUIN1vQlwknCDxlmrBh9xTTg1g6o8q8DnXBqMXMx4YACsvgZnyNYwhKrkCzVpQTJPWCXTgTsNXp73IHbH49VyuZbaBZGpiqwzqYVxujfBnM67DCQNJyQ61G2rVXgUyOZ6byPuOj5UdiPEOjrifN0eoGgGnVP18TNdBA7tjLOmN_XtkYtT2R2j5l3OeVDNw6-_iWw1wV3v5nb8cZTAa38C_NcKOiGaZms4pp2bKjbkECim_2lq0EAQ3HqdTLL-2KD7aO1ygi48COna7xCVIXOUDFlSoXeuCNsOlZzvP4FEvUuEnJ-PHB3ADP6oBWUN68c2J0vyEzWeOyfJfje48bHcrFoX4JZdFKuBn9_zqsrzrwZyElHfz_9_xHRfRHV9EnbTXnub-oxY4_j7_NbJsBTyIIl4R9nGjHP29yXnuCPOt0hrMH89VcV4b_wPR3SWEKgRFo615DzmV9GCakChiTNHCgaeOF4O83ZptQhY0ildH4CGSAN1tMy22b91vnfDZinVIxHdH4LphXUpxsNe41tCMFG8EV1McoqAy3FrEbCk0pObZdp65MttIIAuQDmzpO1ASQv1t7C1D54ckLxTRqT1kz63XVZoZ40eBSuUIMzY_lTt9ThdJ4svRi-B2vpq6sEsy9q-ZL-Um56MsSuYmPojdbukty6nCfpjW-DFb6QTXcFxBkW9cSH&sig=Cg0ArKJSzKH-TeIClMCh&fbs_aeid=%5Bgw_fbsaeid%5D&urlfix=1&adurl=https://www.lenovo.com/in/en/d/deals/business/%3FvisibleDatas%3D4374%253AAll%252520Intel%2525C2%2525AE%252520Processors%26cid%3Din:display:dvnp4z%26dclid%3D%25edclid!%26gad_source%3D7%26gad_campaignid%3D24310912987
            - img "Advertisement" [ref=f5e5]
          - generic [ref=f5e6]:
            - generic:
              - generic [ref=f5e7] [cursor=pointer]
              - button [ref=f5e12] [cursor=pointer]
  - contentinfo [ref=e126]:
    - generic [ref=e127]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

# Test source

```ts
  1  | import {Page,Locator, BrowserContext} from "@playwright/test"
  2  | 
  3  | export class MultipleTab
  4  | {
  5  |     readonly page:Page;
  6  |     readonly context:BrowserContext;
  7  |     readonly selectElementsOption:Locator;
  8  |     readonly alertsmenu:Locator;
  9  |     readonly browserwindows:Locator;
  10 |     readonly newTabButton:Locator;
  11 |     readonly newWindowButton:Locator;
  12 | 
  13 |     newTab!:Page;
  14 |     newWindow!:Page;
  15 | 
  16 |     constructor(page:Page)
  17 |     {
  18 |         this.page=page;
  19 |         this.context=page.context();
  20 |         this.selectElementsOption=page.locator(".card-body").filter({hasText:"Elements"});
  21 |         this.alertsmenu=page.locator(".header-text").filter({hasText:"Alerts, Frame & Windows"});
  22 |         this.browserwindows=page.locator(".text").filter({hasText:"Browser Windows"});
  23 |         this.newTabButton = page.getByRole("button",{name:'New Tab'});
  24 |         //this.verifyText=page.getByText("This is a sample pages1234",{exact:true});
  25 |         this.newWindowButton = page.getByRole("button",{name:'New Window'});
  26 |     }
  27 |      async DemoqaNavigation():Promise<void>
  28 |     {
  29 |         await this.page.goto("https://demoqa.com",{timeout:200000});
  30 |         
  31 |     }
  32 | 
  33 |     async ElementsOption():Promise<void>{
  34 |           
  35 |         await this.selectElementsOption.click();
  36 |     }
  37 |     async WindowsSubMenu():Promise<void>{
  38 |         await this.alertsmenu.scrollIntoViewIfNeeded();
  39 |         await this.alertsmenu.click();
  40 |         await this.browserwindows.click();
  41 |     }
  42 | 
  43 |     async clickNewTab():Promise<void>
  44 |     {
  45 |         [this.newTab]= await Promise.all([this.page.waitForEvent('popup'),this.newTabButton.click()])
  46 |     }
  47 | 
  48 |     textContentNewTab():Locator{
  49 |         return this.newTab.getByText("This is a sample page",{exact:true});
  50 |     }
  51 | 
  52 |     async clickNewWindow():Promise<void>{
> 53 |         [this.newWindow] = await Promise.all([this.context.waitForEvent('page'),this.newWindowButton.click()]);
     |                                                                                                      ^ Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'New Window' }) resolved to 2 elements:
  54 |     }
  55 | 
  56 |     textContentNewWindow():Locator{
  57 |         return this.newWindow.getByText("This is a sample page",{exact:true});
  58 |     }
  59 | }
  60 | 
  61 | 
  62 | 
```