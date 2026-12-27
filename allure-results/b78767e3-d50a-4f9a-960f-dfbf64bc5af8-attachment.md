# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MultipleTabPage.spec.ts >> multiple tab >> New Window handle
- Location: tests\MultipleTabPage.spec.ts:15:9

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected: "demoqa.com/sample"
Received: ""
Timeout:  5000ms

Call log:
  - Expect "toHaveTitle" with timeout 5000ms
    14 × locator resolved to <html>…</html>
       - unexpected value ""

```

```yaml
- heading "This is a sample page" [level=1]
```

# Test source

```ts
  1  | import { MultipleTab } from "../pages/MultipleTabpage";
  2  | import {test,expect} from "@playwright/test";
  3  | 
  4  | test.describe("multiple tab",()=>{
  5  |     test("Multiple tabs",async({page})=>{
  6  |         const MultipleTabObj = new MultipleTab(page);
  7  |         await MultipleTabObj.DemoqaNavigation();
  8  |         await MultipleTabObj.ElementsOption();
  9  |         await MultipleTabObj.WindowsSubMenu();
  10 |         await MultipleTabObj.clickNewTab();
  11 |         await expect(MultipleTabObj.textContentNewTab()).toBeVisible();
  12 |         //await expect(text).toBeVisible();
  13 |     })
  14 | 
  15 |     test("New Window handle",async({page})=>{
  16 |         const MultipleWindowObj = new MultipleTab(page);
  17 |         await MultipleWindowObj.DemoqaNavigation();
  18 |         await MultipleWindowObj.ElementsOption();
  19 |         await MultipleWindowObj.WindowsSubMenu();
  20 |         await MultipleWindowObj.clickNewWindow();
  21 |         await expect(MultipleWindowObj.textContentNewWindow()).toBeVisible();
  22 |         await expect(MultipleWindowObj.titleContentNewWindow()).toHaveURL("https://demoqa.com/sample");
> 23 |         await expect(MultipleWindowObj.titleContentNewWindow()).toHaveTitle("demoqa.com/sample");
     |                                                                 ^ Error: expect(page).toHaveTitle(expected) failed
  24 | 
  25 |     })
  26 | })
```