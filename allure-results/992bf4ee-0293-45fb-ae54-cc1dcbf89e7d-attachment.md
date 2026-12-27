# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dropDownPage.spec.ts >> Dropdown >> selectOption
- Location: tests\dropDownPage.spec.ts:5:5

# Error details

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "https://the-internet.herokuapp.com/dropdown", waiting until "load"

```

# Test source

```ts
  1  | import {Page,Locator} from "@playwright/test";
  2  | 
  3  | export class DropDownPage{
  4  |     readonly page:Page;
  5  |     readonly dropDownField:Locator;
  6  |     readonly selectOption:Locator;
  7  | 
  8  |     constructor(page:Page)
  9  |     {
  10 |         this.page=page;
  11 |         this.dropDownField=page.getByText("Please select an option");
  12 |         this.selectOption=page.getByText("Option 1");
  13 |     }
  14 | 
  15 |     async siteNavigation(): Promise<void>
  16 |     {
> 17 |         await this.page.goto("https://the-internet.herokuapp.com/dropdown");
     |                         ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  18 |     }
  19 | 
  20 |     async dropDownFieldselection():Promise<void>{
  21 |         await this.dropDownField.click();
  22 |     }
  23 |     async selectOptionFromList():Promise<void>
  24 |     {
  25 |         await this.selectOption.click();
  26 |     }
  27 | }
```