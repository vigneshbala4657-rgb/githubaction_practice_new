# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MultipleTabPage.spec.ts >> multiple tab >> Multiple tabs
- Location: tests\MultipleTabPage.spec.ts:5:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('This is a sample pages1234', { exact: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('This is a sample pages1234', { exact: true }) with timeout 5000ms
  - waiting for getByText('This is a sample pages1234', { exact: true })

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
> 11 |         await expect(MultipleTabObj.textContentNewTab()).toBeVisible();
     |                                                          ^ Error: expect(locator).toBeVisible() failed
  12 |         //await expect(text).toBeVisible();
  13 |     })
  14 | })
```