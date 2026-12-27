# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkbox.spec.ts >> Learning Checkbox
- Location: tests\checkbox.spec.ts:5:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//span[@aria-lable=\'Select Desktop\']')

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
    - generic [ref=e124]:
      - heading "Check Box" [level=1] [ref=e125]
      - generic [ref=e127]:
        - generic:
          - textbox "for screen reader"
        - tree [ref=e128]:
          - generic [ref=e131]:
            - treeitem "Select Home Home" [expanded] [ref=e132]:
              - generic [ref=e133] [cursor=pointer]
              - checkbox "Select Home" [ref=e134] [cursor=pointer]
              - generic "Home" [ref=e135] [cursor=pointer]
            - treeitem "Select Desktop Desktop" [ref=e138]:
              - generic [ref=e139] [cursor=pointer]
              - checkbox "Select Desktop" [ref=e140] [cursor=pointer]
              - generic "Desktop" [ref=e141] [cursor=pointer]
            - treeitem "Select Documents Documents" [ref=e144]:
              - generic [ref=e145] [cursor=pointer]
              - checkbox "Select Documents" [ref=e146] [cursor=pointer]
              - generic "Documents" [ref=e147] [cursor=pointer]
            - treeitem "Select Downloads Downloads" [ref=e150]:
              - generic [ref=e151] [cursor=pointer]
              - checkbox "Select Downloads" [ref=e152] [cursor=pointer]
              - generic "Downloads" [ref=e153] [cursor=pointer]
  - contentinfo [ref=e162]:
    - generic [ref=e163]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

# Test source

```ts
  1  | import {Page,Locator} from "@playwright/test";
  2  | import { demoData } from "../test-data/demoData";
  3  | 
  4  | export class CheckBox{
  5  |            readonly page:Page;
  6  |            readonly checkBoxMenu;
  7  |            readonly checkBox;
  8  |            readonly expandPlusIcon;
  9  |            readonly DesktopCheckBox;
  10 |            readonly DesktopExpandPlusIcon;
  11 |            readonly SelectNotes;
  12 |            readonly SelectCommands;
  13 | 
  14 | 
  15 |            constructor(page:Page)
  16 |            {
  17 |            this.page=page;
  18 |            this.checkBoxMenu = page.locator('#item-1', {hasText:'Check Box'}).locator('.text')
  19 |            //this.checkBox=page.locator("//span[@role='checkbox']");
  20 |            this.expandPlusIcon=page.locator(".rc-tree-switcher.rc-tree-switcher_close");
  21 |            this.DesktopCheckBox=page.locator("//span[@aria-lable='Select Desktop']");
  22 |            this.DesktopExpandPlusIcon=page.locator(".rc-tree-switcher.rc-tree-switcher_close");
  23 |            this.SelectNotes=page.locator("//span[@aria-label='Select Notes']");
  24 |            this.SelectCommands=page.locator("//span[@aria-label='Select Commands']");
  25 |            }
  26 | 
  27 |            async selectCheckBoxMenu():Promise<void>
  28 |            {
  29 |                await this.checkBoxMenu.click();
  30 |            }
  31 |            async clickCheckBox():Promise<void>
  32 |            {
  33 |             await this.checkBox.click();
  34 |            }
  35 |            async clickExpandPlusIcon():Promise<void>
  36 |            {
  37 |             await this.expandPlusIcon.click();
  38 |            }
  39 |            async clickDesktopCheckBox():Promise<void>
  40 |            {
> 41 |             await this.DesktopCheckBox.click();
     |                                        ^ Error: locator.click: Test timeout of 30000ms exceeded.
  42 |            }
  43 |            async clickDesktopExpandPlusIcon():Promise<void>
  44 |            {
  45 |             await this.DesktopExpandPlusIcon.click();
  46 |            }
  47 |            async clickSelectNotes():Promise<void>
  48 |            {
  49 |             await this.SelectNotes.click();
  50 |            }
  51 |            async clickSelectCommands():Promise<void>
  52 |            {
  53 |             await this.SelectCommands.click();
  54 |            }
  55 | 
  56 | 
  57 | }
```