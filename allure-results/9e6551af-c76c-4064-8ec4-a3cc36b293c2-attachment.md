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
        - generic [ref=f7e2]:
          - link [ref=f7e4] [cursor=pointer]:
            - /url: https://adclick.g.doubleclick.net/pcs/click?xai=AKAOjsvqhz720aRemymOBEWp7THvBI6KNeMe2o0dmhqhZZXtvnxQjNdmRLlCJ3erodeDaw8ww6PFgl7JqIUcyMHjUqq4YBldSDVTC-dI7oJCm9ECBuVxD4_L7Aa219E2UuF2kFa1luWiTlEx7drKn-q6HeZ4C_rzxP3mFvyRURVKq77v6AMhV4mPoXp5w2H5cm8C0HMPBppsrIHTy7xT5uq3TaMVlh4-RtSH5S5cRxiD3hovH3TZRxm1SyBUkjMHjIEsOGictvi3v82y4hY2wFVMf9ST7BYBZq_fvQf99edVz6iBYpCCRcvNs7ZUAM-C7CpokL6pxOlECac8nnxZBMLklfPIV91NcIVZfnDJAumLO7aEEjS1OI6GIgRGF-Wk-Pwwjq4xfLA0Ayhi-u_twMt5zMQUA1Mo6P1p6n3FHAdidPUdfeGYb6mtubn99FxK2pFnrSXh2Ntb_Xl7it32JJ74o2KLD34c7_AdKDZk0TWYY18o5tJl3UTmTguPLOFgv3gsal9yMGjL0BdazYj1ppGNoqXp98s67TH8LzarTNiHUTLAPIwBeTR0FbsjgY81g875tyHoWgn_oBwGace5ZGPGBzREwrzwRtLddDlNWUjx32qlomzDC9Ob6L-t1-BYTXMNeGDr4qpqaysfSu7YeaJ5m2QaTpst04RofSrTznrxs2r37JRczmTdXLcS9CDwogvoOvrB7gzNaQI_SHzBBZkgYxZ19LDM3aL83ldaIXmyD1yYd-xaIl0nT1lGQ5ej1cqpP97VdvoaNd11qcnOoxAC6qVWaRtXk97xphelXjUzkE4qJ9KMHAatvuS9s0PBL3dCsBGsjst_Maka2JTJsqSrKsCWw2s2bXiB8w6uZa7zwh5tJuGJ-bwVoK0BJSPXiSUF8fc_wz5_z_rsPfPu_wchBXEMtjdO2G290BhVWHkclbe6u5kz_h9_tPyuMbe-fEZrga0q4LfOE_5Zhlk2Vo0D8U9SPJuCNKt4QUvh5KG0asHf_J0yPzKEtVxYUAkR5kdaH40jh916gv46oOGYLDNC19sDjmchrKdxb2JPf2SvCjahVDRlp90Cx-8RfdWPQ3Ai_7zElzDFyllWCF3Wm2oqaob7Zr9Xw74dlK0HgmbZYg4_rsART-0MnBmOz1bo_nMLEjXTEvC4sH1ycnk1fLtoorgAMDrb3IH5wYY_9KrW218q8v94sNrnpIXUQE5GPeKKRzgzPAlH-VjetGocb3UjG24z11MBfg21I5iewrlqjcT9JwAR4P1nYYsRs0GAr57UoaV2IJ59V_DFqWQSQdbEGmpj6SZDippL04Yzc21FMh0Dzl4HU_GJCFainxMNC5U92iBsPs1g-1tk4FlGLuxzC3on0EcE6TU3itJjAetLNxTSLIQ8w0IkkeuhsvCqmkEuX-BMsqLf7gGMEAvJ_1yVjqcrbgiw-YJPBmukPy_0SCYo-7TuxQv5AH6qQ05Hb4lQhxldbVJ4HhtsU5rXu0OUqNlnDBvM9b9qXZ3IR3zlziDcR0Kb4Qt4UAcOPO4_GZAUH0gHN7jqU0W2ublYXJeP1f0zgKOAFyBdBwMp8_mC0VUayiOmdRx8HaVfuskYmXtrPqDCobh7l2woqchBH5rOzU7vVAQKX1LoOgmu1_YQye6eujKv4jxq0f4FNy_Mj3lgVRMYghRwTLnUu2OlUHTp1XQCTwYKabjoKgKFepWuZR2MfqLpf1RaPA12Sp4otiqg8bCW30ZX1ApIdEOCoIOMRCbtVzx58jVqQjBvUYOeSD_yvpD2MllmrHIWgK2btELd4aj6qy0NRrqv041YVgN3qBzmgJOkE1reTAygO7QEnsgHsxlmFteSYAXQ2ECn5i6DLr2xi3bVs_FCkEpMMgFXqcJplQNsL3ay_jLXtMJXtIxWCeoHD29NZag34X1l-HVVHAing3p8gp76topxFioGTZDgV3yHLXtRgsD6gJBw7_tp4yCYkny1O7dSiBmUIg_wHyOQyYyiBu3P2YR7KEPKsOmvJsjTegt7ganbrHs4EMIuZ1JFltNojLoH&sai=AMfl-YQyZlY5M-p4_S38mIDNg33Sfz5n8w30PRxVZBpRhhEdQl4zO-f1dSOx9QZMqZdLWKSjSGP7x-5eA-00GjnWVprXG7tHyPzPBCSfRhsI4_cs80Aby3pDNJcIzgQrUKo_sRiCl4KyoFnATb65dp34iElCOQRgQSuRtVgck9lUEya408f_tOT8_sTyOJE6yq4Cj0-3jrelsWpSisrNSQ_IzIqqaTDN_dmKfTmSSzV7kaP8FOMPeaasTDB-kpTg1d0hkI8Crs2S2IBEXM1GPAWnMkQB-eo0tCFsRTd-ek5N38gxypzTj25YGfW1n8Oa_XjWKp0mdfLqgoBzSXNGQti_RiYfYtQIlEO1lOOHQBddvwNx7VMsOKC9YmyILL5Qk0erDallNqzWH7ranXZcJJdkFAn5Yv1u1wBtfmd1Dj7l_BVm4OvBk2FLUDZ59ZqTN9o2NIr27C6qcIgqSzRKQetiHs4BBiNGNnXOQPWolx1QUU8sIfy96_4dN3UHxAGGmjzsF9Ck_VtPyaObi5N3aqWteou6MxPc4RDVfTsZJwvyG6HfB0xmJQiPDIFVnwIZVnBiKnjFCOdOs-8--TphnXe7JnFgbYnd70m-C47q_-KeBkO20Sw6_feC9reR6F8wkN6zSK7vxQSaKodQBL16P813rqzoX6LvLWDdDgaKQEOX82j2IljwvwooY3dDNPF77BD7Qp4-Lo0zeONojAB7smZQHVSxdAhAea3JBJPmlQLnQ3m96pUmcgLKNPuaMq9qzDuNsktaI3xZG4xbuARR1lL2rxknqrsciO0UqGx4mntS39481wiEzMmL0Gg4Xx5QLIbFEtjPmiFt_K88XNs-4hm83tqvjV39Hvw1FBbEyenTwZcfpr4b0NVp1w9urldLixdQG8R5120pBjHhW5fNncySqUCsLWGIm-cpRjx7qTHV4gGgXWaj_-FgUkj_0OxfxJCGM0rQL6UbdlW4hPHNylB0o9NImmY82p36d2VH6_alay4o6kMrZ-DHmQ-U7mE1UBBeg8vbw8o5qy48njV9pB2eDoHfL_m6sI1-z5OvD3IoZrUX4JktTB35&sig=Cg0ArKJSzMztMyqnIRiV&fbs_aeid=%5Bgw_fbsaeid%5D&urlfix=1&adurl=https://www.lenovo.com/in/en/d/deals/business/%3FvisibleDatas%3D4374%253AAll%252520Intel%2525C2%2525AE%252520Processors%26cid%3Din:display:dvnp4z%26dclid%3D%25edclid!%26gad_source%3D7%26gad_campaignid%3D24310912987
            - img "Advertisement" [ref=f7e5]
          - generic [ref=f7e6]:
            - generic:
              - generic [ref=f7e7] [cursor=pointer]
              - button [ref=f7e12] [cursor=pointer]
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