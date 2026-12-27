# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DatePickerPage.spec.ts >> datepicker test >> datepicker
- Location: tests\DatePickerPage.spec.ts:6:9

# Error details

```
Error: locator.click: Error: strict mode violation: locator('#item-2') resolved to 5 elements:
    1) <li id="item-2" class="btn btn-light ">…</li> aka getByRole('listitem').filter({ hasText: 'Radio Button' })
    2) <li id="item-2" class="btn btn-light ">…</li> aka locator('li').filter({ hasText: /^Frames$/ })
    3) <li id="item-2" class="btn btn-light ">…</li> aka getByRole('listitem').filter({ hasText: 'Date Picker' })
    4) <li id="item-2" class="btn btn-light ">…</li> aka locator('li').filter({ hasText: 'Resizable' })
    5) <li id="item-2" class="btn btn-light ">…</li> aka locator('li').filter({ hasText: /^Book Store$/ })

Call log:
  - waiting for locator('#item-2')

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
      - generic [ref=e37]: Alerts, Frame & Windows
      - generic [ref=e49]:
        - generic [ref=e50] [cursor=pointer]: Widgets
        - list [ref=e63]:
          - listitem [ref=e64] [cursor=pointer]:
            - link "Accordian" [ref=e65]:
              - /url: /accordian
          - listitem [ref=e68] [cursor=pointer]:
            - link "Auto Complete" [ref=e69]:
              - /url: /auto-complete
          - listitem [ref=e72] [cursor=pointer]:
            - link "Date Picker" [ref=e73]:
              - /url: /date-picker
          - listitem [ref=e76] [cursor=pointer]:
            - link "Slider" [ref=e77]:
              - /url: /slider
          - listitem [ref=e80] [cursor=pointer]:
            - link "Progress Bar" [ref=e81]:
              - /url: /progress-bar
          - listitem [ref=e84] [cursor=pointer]:
            - link "Tabs" [ref=e85]:
              - /url: /tabs
          - listitem [ref=e88] [cursor=pointer]:
            - link "Tool Tips" [ref=e89]:
              - /url: /tool-tips
          - listitem [ref=e92] [cursor=pointer]:
            - link "Menu" [ref=e93]:
              - /url: /menu
          - listitem [ref=e96] [cursor=pointer]:
            - link "Select Menu" [ref=e97]:
              - /url: /select-menu
      - generic [ref=e100]: Interactions
      - generic [ref=e112]: Book Store Application
    - generic [ref=e124]:
      - text: Please select an item from left to start practice.
      - iframe [ref=e128]:
        - generic [ref=f7e2]:
          - link [ref=f7e4] [cursor=pointer]:
            - /url: https://adclick.g.doubleclick.net/pcs/click?xai=AKAOjstuEQ8_isdY6PwzVwLXDjcwFcKyeZ3MQVaEVI0uHramDejK6SD3kM8UMTEpsfDNQJNySbVLdZ-PjOUkQ2WiqycNRgCi4rQCwbUxJhVkqHkCvsT1buk-Xc_4pNKE1VViHZyIX1LCQouwJHH7_Cnv1Z2XtHUPzkV0kbmwJiOPkA0iKqP9DnJCVNTq47cF0QkxdW8_gq4E6CTkilqeltIFnJZ_CC51Ln6z5WgvSIDY7WIl-6wKim87LZSXBj_eE-8YEdPoDg7cDLPSgVSNDEgZdD1-Gmr-WWv9S6LmACmEzEctqisHkU5WlwcAqXXSP3wsYn0SG_oISbzYdNyzJ9rLUXYXokZhAq4lHT3faFUZECojObel8nPh17PRYmjB36KNCVT0XvL2ttKMOlFVG1NX8Plove7qpTK7cknVrtrHTCaf5CvWd3sjg3vuiVn8j5AUA0v2mvur38ykvpmnfFsyoJiaPPM7y2cGGXYLeRtBD6jQAKBDEYJBOoPUvi0C-AX5OLRWk0fT1YXg3DdwAUuyM9JPIQwutDXHVgQaXYtQQ-Pra8dThgK4wxqifT-LGNFMm0OxRzCexp62Z8mZhC_urT9GBW-k4GW-3jbBGyRdAPyl0u11wD3pPj2Ut1km5_fIws9abqS1CGPrxMjMDFbnpRZqrtgxOtP-4Zr4JAIOiVIwyq-2_vhYopj6q7_01iDa-8CDjBkW7EVS-aUpPdPO5l9T1hu0cvWRRqy_6mJHc5ZcZ-6V8Z2fm0mPsE-Hd_kdOM5Bm2BCIOMXaiwUG54DtCmulQ_m8xxut1YGrFiWIMzu0bXwHgqnomcTuJQQAdWM_HTkZLlUTj2BS7JKe8HccHIjf2EqHxxI7ailM8YRogbnaZVb7HlLiEbLvwRJaVgetxY_WcKdtqGe1OlkRdzFCBhVZBMpibyhC_xErvopjL6tS3ELApWVVya-PbahFLq5rwgFT_S_vG-j4VLzN-2Oa1Z-CGJ-WDWpYZvc7sSW4Y-eGxaSYYzjUq9Suk4lJ4AqG2wXOeKcg54GCGY6l6qd8bwsT3virkFFvDIfcTmVMXEbS6JvWGukNGTe3BKgTZEAFKGPZnlU12-flugrWUAqcT1bZNZEohpjqD7nixu3r-qPKn4SOhqh-9-FC7jXFDQpP-KE1l4022W5bjzZM4fo8iepuF56FjWw_D_qA96KDjj0kDEaWL0t9zTdvHYOD6mDa4OS-E4knMh0_e-wXlFaLunuxW0-hhJS1reLiKQIRCP-_yOouQJesmTrmOcsKAkKjEuV4zal6rTR0IvVcIgrtKvxr4BZRNwjxCAldXd9dqL_SEqITerFmub4zyX3NMjFKi0RFYXqL9aGRqxmA8ZmRlMK7wfycv_g8Zu2H61XqIyR1JxwRiPH7Zc3OlAmlQsgquq9p-QMuMuz7ozwiWEtHe_0Bfe01KWJqGcOGXoM1epBCjpS1Ctv6SdGaKha9DRazYHKKLRlwcaCn30UpheNOA9Nw5BuRgK1BdbGPh-STJhwwDqIBIP7qsMb7htEVq84cyy6EBsrZUmiFHf5qny5Zvqs4L3CtuL5kTxxNRwnzYek_ZEK-36xY4FT0fxzjOm84Mm62gTeVXtAUyi9OXNPUX7vIqBD6EuS5kaNkmJ6L6xN9g_V5iomXS902BEWE7e7s39EuMyE5GgAHH4ZhJcEwJ1Xwftpe_yYgEyVbfHWyBetcApGjCx16kLSH_RA95qI3XfKCNLDfatcfnpkigvFNcd5xuC9nsDkepriuwjUVbdWTif1tG_bHd0DbeJ7chSYOiLkHBUD3pOMHpc3FKvwEn8zZePUG91ZwN0D7jYfeOGBDe8D5MM_bmYXCJoUK2RfH89aNtzL-8TuA9zB_2rAkxP1sQEA79lvpjgBx5Rta8bjiiAmT0lVBUxF7E0zOo9hVvCm7hwf5KJit9PzKp_HBKgCpyouDeqc6s7Mj435NUQwYZ1a4GufYl4vXzmifE6fOVM00Afrmd1I11dh2k1XGBTO8vBQ43-acE4seo8B8MOLZ-ew6gKi_SJz4fCjinKCvOtJBOvLsqq3bYYD5fiF-xktJro_xNtgBg&sai=AMfl-YRLBHIjDvxoJ9BUrw2u_9IZrhpdSqXxuReQ2IeW4aGShlQRGLz3Nee-Fu56r1P8LVBIMss8WqxOBy8EBFDgMQ7pr2Yg0SOozW8Bgfdjv_yV68jmK6FRAqivdfCWPmVOhLOhh8BzYZHBMf56M5XcSs-tKUnXYKyl_2KgA5BUAGxrovskSFahPaY8wWhudl7twT62GM12XiPYk164BYaTDGb0TKqH1hBZ8jrBnp2sA7wGjMd0uEjSW3gm4-2cfpGi4CATsasln5xDRoNEnqgYXrfo7y4FMQREiONF8eSUtWRGidm1SbnM0xyT2rNFlE7IhPRe9EkhyIVDdXXyyM-LTv-pbrosLQyQxkJ9UDbqdYAUXfAvpCHGKp4rtn8g2Y5SCOf9Ea76_2FliNmu_YLJREJCyw01b5YW_w72H6WlYSPJhe4zb-svHHUuuj8iapyg_H-QnlodPlS0S_YajxuLWrIlRDBzvzab0_Pb6RSOOxVgwCYGhA9kQT0mLnlErzcYI6hOWxAOdWreF7LsA7HoMrC2L9yGLNmluxRGWUZPUGovWk3FcoDIsIB6cM3J7r0p6NQX1eENc6UPEmmZn3fBLlAaY03Q8FuIlbGHDNHpAG9m7C9uesQ07c4ks2ar3ih_8-tR4YtigtfFexbq5yP4locLRhLRZZ1tFtG8mnegq3ylhKFeJb7-u2Qx4l9HWx7Y41zUHGCiq3bYyt9qv34-X8qetqLK3droNNSKjxJqMzY1dUbFbRd5gFGlA70de5jnMsoMRE57bGW0mCI6qFW7Xs94d4Kr48jaQYhLCfqvAE3IeMTl6BJnNjXwT7Hz86SJ0vPZcq82oNvsu6yLsIjXaDKSTb8Xs9Xcn3xmuawHqYU_1wpU4TYeUruw-3WmEP9BbkFKMuzaSbkpi9Uw1xbBfuwVJCKboLPhmO8VOGaM-m34PWd0FZsewXRwmd2863Cp1_lZ9FFOS--ZLU2cnB7xy1y9PYIhbw7Kyf3qwZ_TwuypXx-uKpIuTVVX7yZqUViw7m9L4eTzrqDugMecbmtziN4RxOSv0w&sig=Cg0ArKJSzDCB75fsVTF2&fbs_aeid=%5Bgw_fbsaeid%5D&urlfix=1&adurl=https://et.lufthansa.com/cl.aspx%3FextProvApi%3Dlh_in%26extProvId%3D300%26extPu%3Dlh-dv360%26extLi%3D1031241278%26extPm%3D24305255424%26extCr%3D752463326%26gdpr%3D%26gdpr_consent%3D%26url%3Dhttps://www.lufthansa.com/in/en/local-page/discover-canada-in%26gad_source%3D7%26gad_campaignid%3D24305255424
            - img "Advertisement" [ref=f7e5]
          - generic [ref=f7e6]:
            - generic:
              - generic [ref=f7e7] [cursor=pointer]
              - button [ref=f7e12] [cursor=pointer]
  - contentinfo [ref=e134]:
    - generic [ref=e135]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

# Test source

```ts
  1  | import {Page,Locator} from "@playwright/test"
  2  | 
  3  | export class DatePicker{
  4  |     
  5  |     readonly page:Page
  6  |     readonly selectElementsOption:Locator;
  7  |     readonly DatePickerMenu:Locator;
  8  |     readonly selectWidgets:Locator;
  9  |     
  10 |     constructor(page:Page)
  11 |     {
  12 |         this.page=page;
  13 |         this.selectElementsOption=page.locator(".card-body").filter({hasText:"Elements"});
  14 |         this.selectWidgets=page.locator(".element-group").filter({hasText:"Widgets"});
  15 |         this.DatePickerMenu=page.locator("#item-2");
  16 |     }
  17 | 
  18 |     async ElementsOption():Promise<void>{
  19 |         await this.page.goto("https://demoqa.com");
  20 |            await this.selectElementsOption.click();
  21 |     }
  22 | 
  23 |     async selectWidgetsOption():Promise<void>{
  24 |         await this.selectWidgets.click();
  25 |     }
  26 | 
  27 |     async DatePickerOption():Promise<void>{
> 28 |         await this.DatePickerMenu.click();
     |                                   ^ Error: locator.click: Error: strict mode violation: locator('#item-2') resolved to 5 elements:
  29 |     }
  30 | 
  31 | }
  32 | 
```