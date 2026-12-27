# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MultipleTabPage.spec.ts >> multiple tab >> Multiple tabs
- Location: tests\MultipleTabPage.spec.ts:5:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.pr-1').filter({ hasText: 'Alerts, Frame & Windows' })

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
            - /url: https://adclick.g.doubleclick.net/pcs/click?xai=AKAOjstoemTLHGCCthfhIpVPaF4BTQastY-mTY8B5IB-1qVg5km6ahNZnNPoTLFPLIrNPJ0WzBzz1V6bp_LHaqIKUtyfpKBpIF_h4CouPx24EHHMwfcI59vYBgF91JwgD6jx1rvJbimA0JOUL3eKdN_C-FUVjIMOvJPz474cDZd8qTtNZtnlaWfAs0YhXyDf5Uy9enq_FdTp49q2gkKhb2xiOFvyd3CxPYgJIh89fc22XMb-BxQREVXTi3XHQ9M_N_JmFLEn3Nlhwee75_jEqLRNJt9c_bHBHwhCvJ4jrkijZrVJOV-I9c6vXcFBwflnxYfX5At9XP1RIDv_U5k3ALxyL2mgla56apd3TYHmxh83BCpmpdBZmlQhyUkqwS0ImvEYpCNyHuPWSuyJF-oqNHCf9ggYkMJiRsdGfzQemqOfeHVSiO4MtU2um9iQwuSFGRJke32Vak8HGwJvisSU5Auo9KSrMWbLz9BKHP4U6EtL3y3zWWylyAOjS_Md2A2uvJajURJuy6MynlchLGlYek3c6McniMDLL8JmgDOcn2tBrQzCEzTJsPNAJ1KXLy1oZZokRU_5o1RJjiHfBDLXuWWrcItXLC4VkAjesqzl0ncmlAet1gKO7CTfwL9i4rzibrZYPqRJrkkJVv4256-yLUw4qJghEOHoonAvT3iucZ-s4fp7fbKvJWOSW9em6vTSGd_8OQq0dfxqgFMFypsrBD68qj_dOgeCSZMszEkfqDs2vWzjB7B0q8FWUAe9UuoIxXiVNZAIfIvJcB6s01sr2WQi7j2Y0dSSXx_HcjB8fP0IwZDaF2wfouqI64p09xSRjVEvr4BeVhNUOUrKyYLR5eEvzqEoYMkygkwdIcVI-5k83PS4n6r2vHUu3b22Ea9P_edzLgZDOrOIbMed3KwP7zttXCy7GH_27addc6qcfalWRr_CRmU0DgoNSqrrK9cIMu9CdWPDjN3c8HNNliTBD-mnMzOcuXAW5-JwFUR1nPpG5HLRyMjmEKHhNucH23HUVqgNG6Fn8M9JGXVORVZm_nhC-xeAlBtWZqJwhT_bf4wBOx1weXoLnNOIFlYPyXMy1RTlsOyRHkeCKxaxmR0bGYN9oF_7xXMXn-zaJNBauWxLJ-zKPZBBiafxjluUkd_13Tliqq-dmvbIcGM7D16C8oFUou8xsMiufJwKGMTTp-jVS1ONOChrPdF_a3AjwRMnIWIVkF_izBM-uIRs8_cIG-GnCALtkFKrAIAWFNViIRtcn5y0HVg91MKGmq-j5G1c6F36QLRwDNl9w4hiq9KT70kvNXEClsVq9I1n0D3lfeD-maZELJdqSctmxxeIMAQVZvT1FHz1xZFsjsFRJkv3c20MfEC0XYtXF6nvTXrbSY7FgNR74cfu8dtlTUsvr0tlB6hFAsyxcJeGwPY01ryiJqMNtwZXRk0oUZ3W3l9Ar7YRKQH0LqFt7BXUjibJKF14rnXL_6Agokw66exylMQItNIKsVP3bMqZXkyMr8gmEU5rqMG1wjYJtG2XIpSWA9KrRvTblzzs8PL52fErus7Ws9rQ0rSo36ZpXuSYW0r9-ormFi9N33VuozgLF5u-kTE7RcDhBnHAlCgQi8eSwub00c_qYunTg75rx7jrxG06hNlZ4uWY5RlJEte4DGHLnHd7kzSXoX5XlJM8-MIPmaOgLgZbXRhrft1BH8ukLeHOWguu3xAb2d77rVEEhIU13AHPm3lXukqBGcfxmuGLfBRwT6kAGo6hvsSL6ZMdEFwRI52SUc9RvMrMBgcp6VwJjrlK4Zgqf-r88ea7oDC2FilXrfq0pf0xRyiWHIicx354Valda067ZUa4yjQMarh2II8BxWQqdZw4YCMzEoDiMh3MBhjgIYyz65458yH-2rIiRz97iGrOaYRiTADyjG_oTFVZjl2BSvo6O3fDOYD4PYPCptyecX8BpSohUJ4HjdTJb5E7l7z2QMLuFGBgzrBe-ilKTU8EJSfhPiSEc_utjRfLzwU1NFlxtRVAf-Gvvz775_aWM65D-cC0PAhgc-2TUtCV&sai=AMfl-YQM5qW_62c2tQXFBwRscS5MUFwqGoiZdhi8SMsEMHafi0-qQl2gGaal0KH4BlUee9OwR0vy5T_G2JCLbTXhaZQyzIi3Q6kZG7VbltJc6uBiwV4rDmdW7FXm7xh5BIHr5kRxkpSLwUcfBMFk70e4W2Q8h9BCzNWtZe_nIQPpJasXkt0yaFOaGijFqqgy2uUARoXBV0Fbo0wiq6Iyq5Eqxk3iadLR1x876EpJ9AJCeHqn7B-kU_liuyd-8wL1au-qEL6I2VtaTytX8Jc9c0h5dN1TzYhNdkIYljhDzeVYzgwXsKckRSCGX547m8Sy-n43W1bZ-YKK3uN1NleQ-4RQtQgEPRGimBVTOjLYMgAAZ0lMBUbqrsa91aTC6mYcYOfuSh2ZwibHYSEBte8Q5dH71ykieJfzxAmH--NH9Ob5t4in-aoaHmK5PKFCCLN6KxPBHNN-_clJkBBFJkHnj_UK9VwGWneZKWxPiKXE6wgGRlv3Sf72nGjhVR51OUCQRtjIx9luBSd-63Url0UP6GNh3ZxdbBT-SoX_pX2DMo_RvB7QBgP015R1Q345OIx0IdM2sJ3wwJFEk4PhwvQ5bqmFwZitx5IKgBub8vABfPsjfoO31OTUvOu_Fn1Ui5Cjnqsj58mp93Wc3hd9NAc-jhub0o7cB7gXbhObDOwJ-xe88xzz3oD6KGO-LFITJcUegRivWFd0CACyJh4gPeVs8qsg5BrCxDhw_HgdcZsKYIejmFdHFFC199ePMgSbVWi4UMbkvcUy5ImF5d919m0agE1a_9ABb1yoHazCTB0mn4OTwpKvI71Xh610a-Dllll45VL4QZI3JJwBx_HhCPR7mK8DUQ2X1hVFWWbUKZTWp0XGeDFjA0RGw_dKT7kw_-1TwAVSa6F0XpUw9BrLhqjC31cwEsC1wsJ41WC_N_NA1UWoX52LgGAwCX7DNz2IZgyF-3IUV1J_XQsFkAVv6fWxCRpVYfLMZQqIH08RwhBjsUCRWxmTsbstf7ARd6wQEhgF9oP3-VYfKb_lVYVODfROIVU1IiZiX4iLY8LEPjZDdeguIBkENXo7Uw&sig=Cg0ArKJSzFa3Sz0agFSA&fbs_aeid=%5Bgw_fbsaeid%5D&urlfix=1&adurl=https://pocket-broker.com/register%3Futm_source%3Ddv360%26utm_medium%3Dtcpa%26utm_content%3Dreach%26utm_campaign%3D24303453556%26utm_term%3Dcid-1031151554,agi-24303453556,adi-746477852%26dclid%3D%25edclid!%26gad_source%3D7%26gad_campaignid%3D24224343536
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
  1  | import {Page,Locator} from "@playwright/test"
  2  | 
  3  | export class MultipleTab
  4  | {
  5  |     readonly page:Page;
  6  |     readonly selectElementsOption:Locator;
  7  |     readonly windowsmenu:Locator;
  8  |     readonly browserwindows:Locator;
  9  | 
  10 |     constructor(page:Page)
  11 |     {
  12 |         this.page=page;
  13 |         this.selectElementsOption=page.locator(".card-body").filter({hasText:"Elements"});
  14 |         this.windowsmenu=page.locator(".pr-1").filter({hasText:"Alerts, Frame & Windows"});
  15 |         this.browserwindows=page.locator(".text").filter({hasText:"Browser Windows"});
  16 | 
  17 |     }
  18 |      async DemoqaNavigation():Promise<void>
  19 |     {
  20 |         await this.page.goto("https://demoqa.com",{timeout:200000});
  21 |     }
  22 | 
  23 |     async ElementsOption():Promise<void>{
  24 |           
  25 |         await this.selectElementsOption.click();
  26 |     }
  27 |     async WindowsSubMenu():Promise<void>{
> 28 |         await this.windowsmenu.click();
     |                                ^ Error: locator.click: Test timeout of 30000ms exceeded.
  29 |         await this.browserwindows.click();
  30 |     }
  31 | 
  32 | }
  33 | 
  34 | 
  35 | 
```