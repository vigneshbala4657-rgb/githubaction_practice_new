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
            - /url: https://adclick.g.doubleclick.net/pcs/click?xai=AKAOjsuCohgf-nSJgWX87xuWCnns8etpDyZUkxW-d29HFD_0V1hlPMDUX4b8mqtaWg_gTLOxfufX7s2GEAULvjSQEqZ3DsxTzAQOj9XtWIspXiBfyYbP79q_AAXd857PSTqCgqyf3KV5XH6quflycImOT8rkDHE3gxkYSO-hrwWDHQnKmureLxNMtoOVUZPvXhtOoXmyIVGPDKnTfbO9E_d-7eSlRBV0IixN6npJT9kyk2fwBxtFHY-60L6oJNx6B5Uxyr0KKJmR6Slkn24WP1_mL60U7WSyql0xJZBze_ssL_toq_pCE8-rFYv_FfSMNbl3isVwmRF8wLvQJ0BnKl5ffocvjeru6Wz42lq6n-_1Wrk3PhfV0VaFX3Gh2fqAotXIzr4eNbpGcEseUAhh7uF4AD9SAcJlXDoG6cRX2UdOja0WYpZAv-E3gFFjLJtkV2w6MXT-C73Ty3w-CtT8sdtCHIRDqfV5mumCp29twv8eUqElm21U8IlO49yBRcDkh6LbTtS_uvS05sdAWOrW-dbtCPtEPEQCBYoTdGFhNW51s_B18GGKLz8gXMjjoiQqbrO9ZQ2rovjzCNPu-nVMhfel_z1j89dzWmfR6ZuU-7YIDBcVC7ucr1z1Dgp5Z6ozPQkt_ANy5-uK7T-fe2awK67GE1rmakP-IFS01cHGLlC-J_KrEmWfWnXyFhV9drywAfY67I69LVsA0eerq_k7W5uGAVhVi7B8CEOt6OdlueTlhHmwJbg4aO0I_bD1OfY6CRslGR9FKnYV2tvuYJn8BGray7RQ5xXfdqSL-ZuMCsnZbd2bTqolI4jHnudHdVU517QOeL3oXFJ5-o2LR7kCtnVLgmbGy3Ni348v2BnY2orBQRFfqROHguPsI7u5S9PgSvhNvXMPrfcOiOMD9CtORzBEZ7IppUNjR4GSDgrxJ1PQ5L_aLtZTNRUPiCtiH4BwHxwUn9jUEKje-auwgDZ8KwJifpI6I3COwFz1Mo_iKN_TxptJDx2ntozdrxtr6sMPDYYhTOH4LkahLZLMO-ZCQPP4fPbrDqM9z-CfVLd2p4Je28Lp1f6-IET5cSAXPJjOJdlKAETn5aIII0wvQtOcczfNp2WDZ6hzd21AHblrkqQPgnsN5rVT9BzYdI6xWNw57RMuhn5vMlqtnCjatqGZp3mhdwxUgPC0Ec-anlj3DEulY47ActVNkdfrJ_PDNidf-uFRF53tt7gXy-kLdxa0uoR21nyUGQQ-VIHnRQnETzwmko7kget3y5mkBOMMNrFGQZggGf4_s3_N7TI7YmHD25mWYakBCedi5_IZEl-QLOKxjKsCdDUTlBGokMZjbHSRwboGuMraiKZTcIK5Yrg0QofItMJrM8tDQRx3WSqu92xiGnq-lbq-hf1isLTZDZ-dttZ_YKXPvH17vHuGCguxCKK7vVSp1PuZ_Ed2Vw5Yjc70PkgJNI9MwhVryyGFIVLA0iYD1zuWQV0X3OFpXHDn6HAEd9zY2mGkqFZ_VHq8ZhIGUTLZz7FRblPlx7fpP6fyCT8Q6pW1Q2lyhxFaV9EcTjfe1BrTmyWBp3wG5dVLzFTNkY3FwaXm8n8fvC4hZCQAPzzJ68n7UA6QU0OndXNG_fl1mb7wL6U3k4i3B0qPa2dkrXN5Y6FIXbLd4dIbZtjy9kJYc1nfPClfi9OMuh0GCufOiyVBuSb-G43sO0H7mtALpdczCNxaHk0LmoGzzhAlaPTZOKaG36yzuY5leGKrvP95xHXNHpyipEXEuMCyT-o57opFUZR-Ctgs5a8XIbl0H3_uuMOaIKpKCS6u102qTAoCBbEAIOLlgkWPS_4VXuBFYZBvbBEIyEMAj_5CKx7F9oOEIGexDGVf73pAec2sWvP-aR3uIdEwPQiz_ZLOM7HlhrD_oLRgqMsraF9pIchbUm4RKfdISLZ1xVpjWj82VF78qtKqSMRKWBXjd5lOTt90tsEpSvNcPUH9qDNrFsdZN6dmlmHJs9my1RrMFh4&sai=AMfl-YQbMPAZebh-s4ZFBtNoSS7KdlwuSrFiP0t-Tdj-bglkS-UWACGThZ-9NPFgTF0qw5S-o73Pi9RGRfRl2XsOMh605ZOC2WHxsTVk8lxeDzen0-L4MPQuC2GKNLotwWAYYDcx1w9rSjDAGscgp2akl8MLL08fAg-XteT27HQm-XvTuoM7iJsmcVfDNMeGdbdylOBGtw-IqaxmbUUatbzryJL7tB01_Txo0TTYoPbwfJfVQ5Whh7SXh127tlQIyeSMUnFGmJV5VVgcal19YypaX_xI6VHdn_1aplLiHeGUt9aL-8Qt_jC2v-ijqRxEV0jNrOi-_Jjs6s8yYwqoDKlLIRHyZkaT8L-uaSLDXwM-PvBiZhd1V_8mIE3jZgkeSFmJn02zqIRSnQw87vsvDnwqQkBJXxKv0Hrnl2lmuDscx9Houbh6VN9nB7UzHxWOGUThzbxJ-r6EJcNUhw0RYYdbXupvfAgIp4xC87K-NUF_zUt8N49Vehf6Scu9drOxZVuhgeGkQ3WhrKxmpW5i55yi-I-z7JdttrYR3blKQiL7fUF0PLIb_dO2ZmwXKJ-zlzMCjyjcjvs6O5qhXFW8fccnPH2-27QIZzh9RIYnZjNfzgn3jOgfQv2Q2e-B6Rss_PCsE9f6zJt9Y-eCCKYPc80yyHn3pO9AoU5m2my14takBaxA-X-yIyshDz66O-qolo1i6D3GEjos6K0dryvI33tbVqo_F9nCWsUZDViQe1EdXs165CL5hJyuZz4xU4q4YRZ6Im9k_4GoADYYchD1zMF7Exf6a53X6gMgGtpBDBGsX6VKFBvQqrteWDJDWGsBnBrEOoifafbSckpzhm_JWtmDLrWRa5Lo6K7_pcvc-HA87RM9V-ScYhOuap2tfnrUgYnJLgATw8SkX30isktqI6zKdA&sig=Cg0ArKJSzNrtsX1snf5M&fbs_aeid=%5Bgw_fbsaeid%5D&urlfix=1&adurl=https://www.lenovo.com/in/en/d/deals/business/%3FvisibleDatas%3D4374%253AAll%252520Intel%2525C2%2525AE%252520Processors%26cid%3Din:display:dvnp4z%26dclid%3D%25edclid!%26gad_source%3D7%26gad_campaignid%3D24310912987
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