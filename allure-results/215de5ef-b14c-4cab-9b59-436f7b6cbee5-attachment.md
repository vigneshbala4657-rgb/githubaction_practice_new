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
      - iframe [ref=e159]:
        - generic [ref=f7e2]:
          - link [ref=f7e4] [cursor=pointer]:
            - /url: https://adclick.g.doubleclick.net/pcs/click?xai=AKAOjsvOCiMoTiBuJz0hFT8Ksjh4RQR6i_YH-EQHOFh6I92tbU5DYA6xx_oY0ElzKQPgsOr1QgQFJNyjr12bA-2lNBle60HmGrH-xbzH59fPIAGAUzu_xl6W22YmoVU6OO8r-HuOBqxl3dJmQhFTJ2NULYJRkcz8QtsI298UeUmaYLxaivwhiW6emtSrlfd_aNHqGkT9yj-0-yoXlrhNSb7tpx6JZ7-jqArLbZVb-aSO8wCXzajzqHhOFOxrWhjeFnLl-xzf78OoexwQ6byd83LLTVRV1NmBP4qPP4LdBEIM11GbZHYhnAsECRDbBmTcOPrdlGU6qLChMxav6BBt8zdHOomQlXHH8Xt-ytYY_AklH8GShA5lrLlWVVoC2dvhi7TyG3BArlFCqzDlOVBa0U1J2q4wvWnnebV9OJxmoFCxpdTnQYr2Evy9nFsooKW0Ug1JckUFtitb96c8doGVDfDsrxG5NHiMK9SXuG5wvFZmladF6rERFKXGrypVrNc561YA1LsazIi1cmbeBvUdb6FDRV5fabeZR0KT9R65VKgz1XFxdbb73MHghWNRRH8ZJP-s8Q0eknUzyU90k_xlx7UvocTnk9-e2DjCZ0LkmjX-8X-TnAZmpPCk_cE477f_a81zVOsoQU4aibzf67tHaOkjwtAq0YHmsM5W84gnbeF9OZ49ffQbbT5e6-lCv7YmmvU0_CevnREqzL0xeoppbwqVrV2CkkBnci2vMDHzbu4bPh3d17R1CPMf7mmjVikn4AAEtpUXFsymx13L_LJm7gipo7JdLLpv88mxmupH__dA34yzYHmXf0g_hMjpjxZNNjqb_B1g4M-TNO0NGuapxSsajM5zB8tCBe24gwbIba5lSDgC9rSwnqJ5ZVSoaGyG-oPeuADscPoyvt6tp-o2dnZrmh_aEiDDiCNSxYF1s_pbfYSKlpS0X3KOlXpWzG6MJjFDrmu1GvpGYup_8ky3QJXViPSLjXh2udtyPKf1UD-3lu0QQZpBXWNH2kZOoZwz5gfBZqq_narXsDKHaHik9QifC2SO--9U9235zNnGHFoz384iK6exrocqlsWDfswnse2OyFcGNJC4AwtG1dzMLLhYCpQX3n1gwhii2faTGFf1BlmAhx4ku0WsS5Hfo8kZtfiyFqR9Sv_RuxRO0sl9pZYwjVB2I0O6UL7JLpIwO6CnjsBZaioA204zQXC-R0lGu0JHOrbxfz0Xz__0_-gKxYC5Lwzc_N4nN_76GOBDy0tdDQTix0l8A4b9XHHY0ygRn4dnY_UEo_oGeumAR6OwrB2bqm8woom0i4SKZD0yf51GtPfkPp9_Z8fQs910767RobCi_bO34elzNIWeKmEYwQi6aLUlWUx5PiDftEVLEi8ZNhPvjvk25N00o4DnVLFBk0QVVGUXcz5auplXqKEmSblVeAYnXGx-lGPkusp5fMt9y2Nc2IN1qsax5Hna0MV-cglF1OQcmWut4m6QAuVIO1B4lxyf7sAsKairTZUwczgy35t4-ngCVH7_-KMOFKqOhRQQMSXt5ysnPFGi6uhoW7f6OV2fRL1IzK7eorYauXakjLRmf24DhGz2aBQ6GvdS5WCrCGrWmRI2jH-IGzcFOO62gQasITNjmSh3Tafz707zerAht86e7DVg8LHS6bUv1t4l5fyOCD5yctIUs_-zyY8ILymmz8YwcSG0qdVIHy20IzMYSVb81rpnf1Wu2fB5y6BbTzAdiNill4XjQhqqh_MXbj9UwS_tLdxMZV6c6VE0JmuPEWZDyMe-AHUtkpJgkdnue1oy-e9NP_w&sai=AMfl-YQqSyM3xJ9JhZIAQ5vuVkXWDTkNcGA-FNAvO1wZiJV8RUReB9HwavUvIpVxvVkspBZE4_7mTDkWhrCBYFnK-2gGU_nz0TsE_O87S3IrFa3UFC69Qqke2Ug0zxjs91TaRlqXuTENrj18J9qpsrq3el9azezuXySfpDEBILwEjJPPSQx1MdAe1KQVjTe3Ntt5nY25HUPXCEAv0zFjbOxNa1eOIpNr4vE1KWfLNS4PAHDI39z_97IsLGQsO53h8KheeFGTf5ufv1qT8zsLs2UnQdy-SX53Rds7nEPoUxMCxn-ihAvUhkSJ0gX_jBke5NKW_0E-q84Ed4otf9dKkkwzvKis1SloeEUa_50iQxYPthEETI-lVX8d4-LcI6RcizaI2SUHAoHWO9Dppocd4XoAfZjmRvGO_i6f7UDke-KUBFr1HnwKcrqLHJ0NefiHI2HKEZgLLSLGUdjK5JiOFV_Ocu3MxQSD62qvKNTWflU_A_KVYUaGEJwwLHlTRk1PtBxC8PX_CvQVT4_TJRnH4wraB8bnuf50-lxGGyjdpiydhsWllvHqB3Cm2K8KwCj6IMSH3SuZnm5EaI2Cb0hgu3Ae8GszQ8HhQcNGxeZ99BtkK_gtxQr7pdkcD6r6KeIT_tIrhrkpcImILoqJct6uorXZsFY8VyVBxpS7h8En9E54ESEK8AFZnJJeoceC6YlgEIltUF0-P_b61IOW6D-1JQCq6r62s3LvYGrJYDUVmjk05n2JJWX-hhcrCJGzr5gxxclSTpx0eoKHs1qV8kCXL3bAtfHXW8sSxWxw4Iul0H8muBghwJqqaERuaERHbbSrLhTsMbIkeIXxoQRSCD8YNKiNr763exSCxF_9pIpqFx-1jMP4xQsLAmaoYUTXM08iwnRYh38BU30I-ezqaie_kk6j519Ojmb7rLbfwwwaFpNviCLh60_rWl8FIqSOHuuXjxaFJida1g4S2ZGd8j8nYEfmLz8sIhYFPCSbbFUjjNzjhKwLm4hx6OmATQW5BAYOLW-HjKJ4M1NNGvvpLMBE8vHdLTu9ng&sig=Cg0ArKJSzHkkgpEOIohf&fbs_aeid=%5Bgw_fbsaeid%5D&urlfix=1&adurl=https://www.expedia.co.in/ega/dmo/662018/%3F%26%3Folacid%3DEG_REACH.DISPLAY.662018%26IO%3D662018%26dclid%3D%25edclid!%26gad_source%3D7%26gad_campaignid%3D24308118915
            - img "Advertisement" [ref=f7e5]
          - generic [ref=f7e6]:
            - generic:
              - generic [ref=f7e7] [cursor=pointer]
              - button [ref=f7e12] [cursor=pointer]
  - contentinfo [ref=e165]:
    - generic [ref=e166]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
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