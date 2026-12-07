# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demopage.spec.ts >> fill textbox
- Location: tests\demopage.spec.ts:12:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByPlaceholder('Full Name')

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
  1  | import {Page,Locator} from '@playwright/test';
  2  | import { demoData } from '../test-data/demoData';
  3  | import {config} from '../config/environment';
  4  | 
  5  | export class DemoPage
  6  | {
  7  |     readonly page:Page;
  8  |     readonly clickelementsoption;
  9  |     readonly clicktextboxoption;
  10 |     readonly fullname;
  11 |     readonly email;
  12 |     readonly currentaddress;
  13 |     readonly permanentaddress;
  14 |     readonly submitbutton;
  15 |     readonly validatename;
  16 |     readonly validateemail;
  17 |     readonly validatecurrentaddress;
  18 |     readonly validatepermanentaddress;
  19 |     
  20 |     constructor (page:Page)
  21 |     {
  22 |         this.page=page; 
  23 |         this.clickelementsoption=page.getByText("Elements");
  24 |         this.clicktextboxoption=page.getByText("Text Box");
  25 |         this.fullname=page.getByPlaceholder("Full Name");
  26 |         this.email=page.locator("#userEmail");
  27 |         this.currentaddress = page.getByPlaceholder("Current Address");
  28 |         this.permanentaddress = page.locator("#permanentAddress");
  29 |         this.submitbutton=page.getByRole('button',{name:'Submit'});
  30 |         this.validatename=page.locator("#output").locator("#name");
  31 |         this.validateemail=page.locator("//div[@id='output']//p[@id='email']");
  32 |         this.validatecurrentaddress=page.locator("//div[@id='output']//p[@id='currentAddress']");
  33 |         this.validatepermanentaddress=page.locator("//div[@id='output']//p[@id='permanentAddress']");
  34 |     }
  35 |     async navigateToDemoSite():Promise<void>{
  36 |             await this.page.goto(process.env.DemoURL!);
  37 |     }
  38 |     async clickOnElements():Promise<void>
  39 |     {
  40 |         await this.clickelementsoption.click();
  41 |     }
  42 | 
  43 |     //TextBox
  44 |     async clickTextBox():Promise<void>{
  45 |         await this.clicktextboxoption.click();
  46 |     }
  47 | 
  48 |     async fillFullNameField():Promise<void>
  49 |     {
> 50 |         await this.fullname.fill(demoData.fullName);
     |                             ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  51 |     }
  52 | 
  53 |     async fillUserEmail():Promise<void>
  54 |     {
  55 |         await this.email.fill(config.email!);
  56 |     }
  57 | 
  58 |     async fillCurrentAddress():Promise<void>{
  59 |         await this.currentaddress.fill(demoData.currentaddress);
  60 |     }
  61 | 
  62 |     async fillPermanentAddress():Promise<void>
  63 |     {
  64 |         await this.permanentaddress.fill(demoData.permanentaddress);
  65 |     }
  66 |     async clickSubmitButton():Promise<void>
  67 |     {
  68 |         await this.submitbutton.click();
  69 |     }
  70 |     async validateNameValue():Promise<void>
  71 |     {
  72 |         console.log(await this.validatename.innerText());
  73 |     }
  74 |     async validateEmailValue():Promise<void>
  75 |     {
  76 |         console.log(await this.validateemail.innerText());
  77 |     }
  78 |     async validateCurrentAddressValue():Promise<void>
  79 |     {
  80 |        console.log(await this.validatecurrentaddress.innerText());
  81 |     }
  82 |     async validatePermanentAddressValue():Promise<void>
  83 |     {
  84 |        console.log(await this.validatepermanentaddress.innerText());
  85 |     }
  86 | }
  87 | 
```