# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MultipleTabPage.spec.ts >> multiple tab >> New Window handle
- Location: tests\MultipleTabPage.spec.ts:15:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.text').filter({ hasText: 'Browser Windows' })
    - locator resolved to <span class="text">Browser Windows</span>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <iframe width="970" height="250" tabindex="0" scrolling="no" marginwidth="0" frameborder="0" marginheight="0" data-load-complete="true" aria-label="Advertisement" title="3rd party ad content" data-google-container-id="1" allow="private-state-token-redemption" id="google_ads_iframe_/21849154601,22343295815/Ad.Plus-970x250-2_0" name="google_ads_iframe_/21849154601,22343295815/Ad.Plus-970x250-2_0"></iframe> from <div class="col-12 mt-4 col-md-6 col-xl-7">…</div> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <iframe width="970" height="250" tabindex="0" scrolling="no" marginwidth="0" frameborder="0" marginheight="0" data-load-complete="true" aria-label="Advertisement" title="3rd party ad content" data-google-container-id="1" allow="private-state-token-redemption" id="google_ads_iframe_/21849154601,22343295815/Ad.Plus-970x250-2_0" name="google_ads_iframe_/21849154601,22343295815/Ad.Plus-970x250-2_0"></iframe> from <div class="col-12 mt-4 col-md-6 col-xl-7">…</div> subtree intercepts pointer events
    - retrying click action
      - waiting 100ms
    43 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <iframe width="970" height="250" tabindex="0" scrolling="no" marginwidth="0" frameborder="0" marginheight="0" data-load-complete="true" aria-label="Advertisement" title="3rd party ad content" data-google-container-id="1" allow="private-state-token-redemption" id="google_ads_iframe_/21849154601,22343295815/Ad.Plus-970x250-2_0" name="google_ads_iframe_/21849154601,22343295815/Ad.Plus-970x250-2_0"></iframe> from <div class="col-12 mt-4 col-md-6 col-xl-7">…</div> subtree intercepts pointer events
     - retrying click action
       - waiting 500ms
    - waiting for element to be visible, enabled and stable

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
            - link "Browser Windows" [ref=e52]:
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
      - text: Please select an item from left to start practice.
      - iframe [ref=e112]:
        - generic [ref=f5e2]:
          - link [ref=f5e4] [cursor=pointer]:
            - /url: https://adclick.g.doubleclick.net/pcs/click?xai=AKAOjstiY-HIdUHmO8gT7G47gw_Nv8oS0LH1cpT_mR8WGUOqdIEpgfyudr9_tc-ogzdXDLl_ILp1biHqn6v0hLo5SaBflr532m4ZInFe-o2l8e3vBIhs96YIJaGQzB_UvtM464a0VEAIaW5o9v9ywx8fDDPsKWEW7VLjSSC6hiS7UJ7RkM8eedXqgclMk9mnevx9I-gEqyY9c5IMAvUpx_9uuDWodoA8DgpKXLjVvUtBPKOQ3ja-9k1jjliAwNrDDRKeXdZ_K43KqvJWyWziGhZRQQeyvLwb0FCZY0CjmITAHsE-9_Do0ePoYP45HVuToj58lEFm4yI7ZL4mXTQteYmi7aFE-67O0BMQacxbdw5X0ihnOFovMK4a9wPdWkWZyYRcZe75R7LoPTHzZJPFjUrg4BKb7vyRNo4Z2XOybpGSLOl356kfVSiqjhDw9bqJakbSYQrk9SniYrvvj_qDNydWlWRhkYXo2f_unTu7ecXRLIU1EnhCh_2L21C9vyIY_-WWENZQlHLbtZcqUMLOlmm5UGjLte5UjglLAbO0zGiqebE64xsXcQST1C9Z5fq0_lBb11VKJHfO3pKDIK8Mng45Bvn6H78rs33SYCBgfU9EHOWLlv8sKithN0fQm7RSP-nejnkM-l5ki-K9h1FGsoQicLnK56MrjSKQST1ICIvSeFJY2dHh2Y32sSfoXHVerLNKOktutJtz2XwquEwPKfFIqwzL6EaOZThxF4HBRZRO_o1DVXHc3wMcW7VZpcDIkAjKpbDVEDmoJUS_ypBHN20KA2DwonMI2GO59r-Dawb-vED40H3cwag_LVHTftGvuMQ1HXZDAfwdmZ_BKAb31onmdxoIviwHfpDH_PNa_2-wSLiKdWlSGA-Zc5dc-ZCuLhxj59VHKYgoqGfxPXvMhmLTWm3NsRpFElUbmnZ-t1i5HIHzgQVZcMwhq-aAoErNcC9kvCK0yurGm3G1dINlDcuXPTAUotzZ6cWDeehfLNy2SEi8hlySGAT2WZllwR5sdhhQTx2KuahA_4ey7Fe26gC3DTy83dv8OL16IzFD0kMHMkYY6v3JvH3qKKMSz9KpnXVoEDK3ZBoMPybLLGnwY0KGINBTuCO4ACagCnweEERZQfRe6Ty5o4X8tXkJiAorcYyc2_qgryKuSZx9Huck0-0I3p-ReVYUpHkjWQnztiJ07syiQjByN92vQJ8BC-mBMpRf8FcX-wkH440pqpECV1GSS9WagcijTyg5AuSa3w910kaOK36-mXuvRR5Z1-mpiX4atufdZ3UblWgxSdPi6iXO0kC6Vmpw6jplBBZsqptHIAJIXsrJx7sVaRnCsoeimbiFHtloIbiUcnhAyAF0KGWElpJDN-zWb48K_0PcMeljzW3dqwS0EnHt7w71r2CRKq6m2MhECgPLHDvYq9CLx9q5_iWPO24daplMRqtvvMFjeJttW76REnm106AlEmjbPh25PfD7P11JjYBiN7FDpUwvUmlO6kskhiev621qjJdq7grMXevjsOGF7HhZIY0ECVrw-CnMXYhnSFveYjmtzWCYMA0bkaQBmkk39fPQtEoAi-CkLNcH710xGE6uoHZUqmqtanDBGQ1cuRRywcUp2YOoTWOgv2k3s-awoI5fOkjreT9FbqUv9-LaxluykoKXblsbbdpb04npmjN8v0oo-CwErYcibbzzm8ZmGiWDUsBt9mnRtjlMgVQCJrDlPDSFs2nHUdUR60536mPahmGrL1V_QedBBCpzrd32rtGqM-etOsTrpEM-8145ku913KAUgbd7U-C4NPGDxTMibIgKQ-edhuydQCRZLlAS8QhHy3b48ZNj43H4Z61clSN3qbrreKDRQSCfhmYlKXMQ622vSPTC56l8GcAcA5PjuqGvjoc9lfeT_9QPSdMAxObFoqL9mbqVrWwU37IZ8YvFjxlRY6lPtc_u1fDqlBZUM9lj51ZFURiZtNc9cst_ocNQST258Zx8DD80GxjtJAl6_S0qLYAmlyYLiQ&sai=AMfl-YT8ETvhuj1WPbeTPoF5RRDG5n-jZc5ThClaMdKdWDIkfa92zK7fyBtzR8sfNfQLhgH856VJl_rTPd3Yan8Oc9ThC3X9_e0A71zM9JPRJWN1OiKUrxn7oAuCIcyvDKnP2Tln1aNUdWA3Gu2msLsDgS_PHncEt3VgzmvssvqK-Y92HdI69PDWQ_caTZs6RnlcDnnqNbt1tq5APwInvEb6LFjlSJBl4QSGQujKVCRbvH1mlf21krDspnHmOZtI-eT7UqTq9XDERbz2zctgovYy0LNwPlLKn9EIPMuwrhOhwyiH6IKmBOvEQsxebOwuESBX41B-dVedUemhkARdI5HYXHesam6mDO9Fpt6XnDzjSaLvck9KFK_qXwLCetWcPoaU4bsUa5hyqSSTmmqV3op8pz1vG3V8f0mT33uZIgJ4IRrHr-2trBhFpC3GINKbU2hVxqFtzvq8w4BtvABCsaixOhoI0z4tuV0x2vNUDybnfQMhAtVr95M4_HaBNbaDQpJzCiv2ZuSsXNUPyI_i57Bx7-Nzitu-dv1t8jDw0O5lGbGh69xLxVGqZtgRBg1lS5THQCx0wrooQak2_kYxtuRCui43MrqA7BOpWQbiHbX1-sS-tjotWezSy_3mOigpEHui_9uDygl6euqw1EqlPaBnA2yxft3F7n6obVQ1AQx55Fc9jNNdYrZKyxVpkHnkTvVu2hrBYHhaLFVRAaLB8xfsgPo_4naPneKZeYgc0SZvTfFsmIjRP6LmliV_9EpoQwLbOi-g2Qxsq5zPydXeyzkndpxg6PthYwbs9BQAS6bRDxIuqe06H-EyiTkG7iJttfywZUmWtSATvD3hd4mSYJUMG0gdtX-eq-o_6XOEFbpk5ycyuMqDKWMFGOx2WBF_aNVHPfMv38yUpbU4Dq9ks-7LonYbG7gzMu3KRsvo31lt-5myfFRrFVCgGJ5AGRntlUEJKceyTR3_EK2HkQR18Boiv5QXkm0xiaet9y1hpTskbckayUua99hWSM8dnQLyk6wv7LVPR6zr1iHmHNSo_J721xELt30ltjsAa34oR7l-ov4LbuN8D_l8qu_s&sig=Cg0ArKJSzPW8orggn8tV&fbs_aeid=%5Bgw_fbsaeid%5D&urlfix=1&adurl=https://www.lenovo.com/in/en/d/deals/business/%3FvisibleDatas%3D4374%253AAll%252520Intel%2525C2%2525AE%252520Processors%26cid%3Din:display:dvnp4z%26dclid%3D%25edclid!%26gad_source%3D7%26gad_campaignid%3D24310912987
            - img "Advertisement" [ref=f5e5]
          - generic [ref=f5e6]:
            - generic:
              - generic [ref=f5e7] [cursor=pointer]
              - button [ref=f5e12] [cursor=pointer]
  - contentinfo [ref=e118]:
    - generic [ref=e119]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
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
  25 |         this.newWindowButton = page.getByText("New Window",{exact:true});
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
> 40 |         await this.browserwindows.click();
     |                                   ^ Error: locator.click: Test timeout of 30000ms exceeded.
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
  53 |         [this.newWindow] = await Promise.all([this.context.waitForEvent('page'),this.newWindowButton.click()]);
  54 |     }
  55 | 
  56 |     textContentNewWindow():Locator{
  57 |         return this.newWindow.getByText("This is a sample page",{exact:true});
  58 | 
  59 |     }
  60 |     
  61 |     titleContentNewWindow(){
  62 |         return this.newWindow.title();
  63 |     }
  64 | }
  65 | 
  66 | 
  67 | 
```