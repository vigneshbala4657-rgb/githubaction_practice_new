# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demoGuruPage.spec.ts >> Demo guru page >> Accessing table elements
- Location: tests\demoGuruPage.spec.ts:5:8

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//tr[.//td[normalize-space()="Apollo Hospitals"]]')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e3]:
    - generic [ref=e5]:
      - link "Home" [ref=e6] [cursor=pointer]:
        - /url: https://demo.guru99.com/
      - link "Demo Site" [ref=e8] [cursor=pointer]:
        - /url: https://demo.guru99.com/
    - generic [ref=e11]:
      - link:
        - /url: https://guru99.live/q1u4on
      - paragraph [ref=e12]:
        - link [ref=e13] [cursor=pointer]:
          - /url: https://guru99.live/q1u4on
          - img "JIRA Top ADS" [ref=e14]
  - navigation [ref=e16]:
    - list [ref=e19]:
      - listitem [ref=e20]:
        - link "Selenium" [ref=e21] [cursor=pointer]:
          - /url: "#"
      - listitem
      - listitem [ref=e23]:
        - link "Insurance Project" [ref=e24] [cursor=pointer]:
          - /url: http://demo.guru99.com/insurance/v1/index.php
      - listitem [ref=e25]:
        - link "Agile Project" [ref=e26] [cursor=pointer]:
          - /url: http://demo.guru99.com/Agile_Project/Agi_V1/
      - listitem [ref=e27]:
        - link "Bank Project" [ref=e28] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e30]:
        - link "Security Project" [ref=e31] [cursor=pointer]:
          - /url: http://demo.guru99.com/Security/SEC_V1/index.php
      - listitem
      - listitem [ref=e32]:
        - link "Telecom Project" [ref=e33] [cursor=pointer]:
          - /url: http://demo.guru99.com/telecom/index.html
      - listitem [ref=e34]:
        - link "Payment Gateway Project" [ref=e35] [cursor=pointer]:
          - /url: http://demo.guru99.com/payment-gateway/index.php
      - listitem [ref=e36]:
        - link "New Tours" [ref=e37] [cursor=pointer]:
          - /url: http://demo.guru99.com/test/newtours/
      - listitem [ref=e38]:
        - link "SEO" [ref=e39] [cursor=pointer]:
          - /url: "#"
  - generic:
    - generic [ref=e41]:
      - generic [ref=e42]:
        - generic [ref=e43]:
          - generic [ref=e44]: Top Gainers
          - generic [ref=e46]:
            - text: BSE |
            - link "NSE" [ref=e48] [cursor=pointer]:
              - /url: "#"
        - generic [ref=e51]: "Last updated: 11 Dec, 13:51"
      - generic [ref=e53]:
        - heading "Gainers" [level=2] [ref=e54]
        - link "Daily" [ref=e56] [cursor=pointer]:
          - /url: "#"
        - link "Weekly" [ref=e58] [cursor=pointer]:
          - /url: "#"
        - link "Monthly" [ref=e60] [cursor=pointer]:
          - /url: "#"
      - generic [ref=e61]:
        - heading "Losers" [level=2] [ref=e62]
        - link "Daily" [ref=e64] [cursor=pointer]:
          - /url: "#"
        - link "Weekly" [ref=e66] [cursor=pointer]:
          - /url: "#"
        - link "Monthly" [ref=e68] [cursor=pointer]:
          - /url: "#"
      - generic [ref=e69]:
        - link "All" [ref=e70] [cursor=pointer]:
          - /url: "#"
        - text: "|"
        - strong [ref=e71]: Group A |
        - link "Group B" [ref=e72] [cursor=pointer]:
          - /url: "#"
        - text: "|"
        - link "Group M" [ref=e73] [cursor=pointer]:
          - /url: "#"
        - text: "|"
        - link "Group T" [ref=e74] [cursor=pointer]:
          - /url: "#"
        - text: "|"
        - link "Group MT" [ref=e75] [cursor=pointer]:
          - /url: "#"
        - text: "|"
        - link "Group Z" [ref=e76] [cursor=pointer]:
          - /url: "#"
      - table [ref=e78]:
        - rowgroup [ref=e79]:
          - row [ref=e80]:
            - columnheader "Company" [ref=e81]
            - columnheader "Group" [ref=e82]
            - columnheader "Prev Close (Rs)" [ref=e83]
            - columnheader "Current Price (Rs)" [ref=e84]
            - columnheader "% Change" [ref=e85]
        - rowgroup [ref=e86]:
          - row [ref=e87]:
            - cell [ref=e88]:
              - link "JK Tyre & Industries" [ref=e89] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e90]
            - cell "117.9" [ref=e91]
            - cell "500.2" [ref=e92]
            - cell "+ 8" [ref=e93]
          - row [ref=e94]:
            - cell [ref=e95]:
              - link "IL&FS Transportation" [ref=e96] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e97]
            - cell "227.9" [ref=e98]
            - cell "653.5" [ref=e99]
            - cell "+ 3" [ref=e100]
          - row [ref=e101]:
            - cell [ref=e102]:
              - link "Kwality" [ref=e103] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e104]
            - cell "139.9" [ref=e105]
            - cell "216.1" [ref=e106]
            - cell "+ 6.2" [ref=e107]
          - row [ref=e108]:
            - cell [ref=e109]:
              - link "Gujarat Narmada Vall" [ref=e110] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e111]
            - cell "424.4" [ref=e112]
            - cell "510.5" [ref=e113]
            - cell "+ 2.6" [ref=e114]
          - row [ref=e115]:
            - cell [ref=e116]:
              - link "Deepak Fertilisers" [ref=e117] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e118]
            - cell "444" [ref=e119]
            - cell "298.8" [ref=e120]
            - cell "+ 6.9" [ref=e121]
          - row [ref=e122]:
            - cell [ref=e123]:
              - link "Asian Paints Ltd." [ref=e124] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e125]
            - cell "198.1" [ref=e126]
            - cell "691" [ref=e127]
            - cell "+ 6.1" [ref=e128]
          - row [ref=e129]:
            - cell [ref=e130]:
              - link "IL&FS Transportation" [ref=e131] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e132]
            - cell "856.6" [ref=e133]
            - cell "907.9" [ref=e134]
            - cell "+ 7.9" [ref=e135]
          - row [ref=e136]:
            - cell [ref=e137]:
              - link "YES Bank Ltd." [ref=e138] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e139]
            - cell "957.4" [ref=e140]
            - cell "509.4" [ref=e141]
            - cell "+ 2.8" [ref=e142]
          - row [ref=e143]:
            - cell [ref=e144]:
              - link "Asian Paints Ltd." [ref=e145] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e146]
            - cell "649.6" [ref=e147]
            - cell "453.1" [ref=e148]
            - cell "+ 5.1" [ref=e149]
          - row [ref=e150]:
            - cell [ref=e151]:
              - link "YES Bank Ltd." [ref=e152] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e153]
            - cell "901.3" [ref=e154]
            - cell "505.4" [ref=e155]
            - cell "+ 8.1" [ref=e156]
          - row [ref=e157]:
            - cell [ref=e158]:
              - link "Welspun Corp" [ref=e159] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e160]
            - cell "673.1" [ref=e161]
            - cell "41" [ref=e162]
            - cell "+ 9.8" [ref=e163]
          - row [ref=e164]:
            - cell [ref=e165]:
              - link "Ambuja Cements Ltd." [ref=e166] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e167]
            - cell "894" [ref=e168]
            - cell "186.2" [ref=e169]
            - cell "+ 9.7" [ref=e170]
          - row [ref=e171]:
            - cell [ref=e172]:
              - link "Mangalore Refine" [ref=e173] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e174]
            - cell "40.6" [ref=e175]
            - cell "675.8" [ref=e176]
            - cell "+ 2.8" [ref=e177]
          - row [ref=e178]:
            - cell [ref=e179]:
              - link "HDIL" [ref=e180] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e181]
            - cell "711" [ref=e182]
            - cell "89.4" [ref=e183]
            - cell "+ 2.4" [ref=e184]
          - row [ref=e185]:
            - cell [ref=e186]:
              - link "Rashtriya Chemicals" [ref=e187] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e188]
            - cell "854.5" [ref=e189]
            - cell "26.7" [ref=e190]
            - cell "+ 3.4" [ref=e191]
          - row [ref=e192]:
            - cell [ref=e193]:
              - link "IDFC L" [ref=e194] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e195]
            - cell "33.8" [ref=e196]
            - cell "868" [ref=e197]
            - cell "+ 4.3" [ref=e198]
          - row [ref=e199]:
            - cell [ref=e200]:
              - link "IRB Infrastructure" [ref=e201] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e202]
            - cell "909" [ref=e203]
            - cell "183.1" [ref=e204]
            - cell "+ 7.1" [ref=e205]
          - row [ref=e206]:
            - cell [ref=e207]:
              - link "Max Financial Servic" [ref=e208] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e209]
            - cell "509.1" [ref=e210]
            - cell "725.3" [ref=e211]
            - cell "+ 7" [ref=e212]
          - row [ref=e213]:
            - cell [ref=e214]:
              - link "Blue Dart Expres" [ref=e215] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e216]
            - cell "72.5" [ref=e217]
            - cell "195.1" [ref=e218]
            - cell "+ 6.7" [ref=e219]
          - row [ref=e220]:
            - cell [ref=e221]:
              - link "Chennai Petro." [ref=e222] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e223]
            - cell "741.5" [ref=e224]
            - cell "69.3" [ref=e225]
            - cell "+ 9.5" [ref=e226]
          - row [ref=e227]:
            - cell [ref=e228]:
              - link "HDIL" [ref=e229] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e230]
            - cell "152.3" [ref=e231]
            - cell "424.4" [ref=e232]
            - cell "+ 6.9" [ref=e233]
          - row [ref=e234]:
            - cell [ref=e235]:
              - link "Cera Sanitaryware L" [ref=e236] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e237]
            - cell "834.1" [ref=e238]
            - cell "287" [ref=e239]
            - cell "+ 8.3" [ref=e240]
          - row [ref=e241]:
            - cell [ref=e242]:
              - link "Colgate Palm." [ref=e243] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e244]
            - cell "909.2" [ref=e245]
            - cell "887.6" [ref=e246]
            - cell "+ 8.7" [ref=e247]
          - row [ref=e248]:
            - cell [ref=e249]:
              - link "Kwality" [ref=e250] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e251]
            - cell "354.3" [ref=e252]
            - cell "359.1" [ref=e253]
            - cell "+ 6" [ref=e254]
          - row [ref=e255]:
            - cell [ref=e256]:
              - link "Welspun Corp" [ref=e257] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e258]
            - cell "998.7" [ref=e259]
            - cell "142.3" [ref=e260]
            - cell "+ 3.4" [ref=e261]
          - row [ref=e262]:
            - cell [ref=e263]:
              - link "Escorts Ltd." [ref=e264] [cursor=pointer]:
                - /url: http://demo.guru99.com/
            - cell "A" [ref=e265]
            - cell "38" [ref=e266]
            - cell "200.9" [ref=e267]
            - cell "+ 8.3" [ref=e268]
      - paragraph [ref=e269]:
        - text: © Copyright - Demo Guru99 2026
        - link [ref=e270] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/guru99/
        - link [ref=e272] [cursor=pointer]:
          - /url: https://www.facebook.com/Guru99Official
        - link [ref=e274] [cursor=pointer]:
          - /url: https://twitter.com/guru99com
        - link [ref=e276] [cursor=pointer]:
          - /url: https://www.guru99.com/newsletters.html
      - generic [ref=e278]:
        - link:
          - /url: https://guru99.live/tjn767
        - paragraph [ref=e279]:
          - link [ref=e280] [cursor=pointer]:
            - /url: https://guru99.live/tjn767
            - img "Random Image" [ref=e281]
    - generic [ref=e283]:
      - heading [level=2]:
        - link:
          - /url: http://demo.guru99.com
```

# Test source

```ts
  1  | import {Page,Locator} from "@playwright/test";
  2  | 
  3  | export class DemoGuruPage{
  4  |     readonly page:Page;
  5  |     readonly tableselection:Locator
  6  | 
  7  |     constructor(page:Page)
  8  |     {
  9  |         this.page=page;
  10 |         this.tableselection = page.locator('//tr[.//td[normalize-space()="Kwality"]]');
  11 |     }
  12 | 
  13 |     async navigateToDemoGuru():Promise<void>
  14 |     {
  15 |         await this.page.goto("https://demo.guru99.com/test/web-table-element.php");
  16 |     }
  17 | 
  18 |     async tableSelection():Promise<void>
  19 |     {
> 20 |         await this.tableselection.click();
     |                                   ^ Error: locator.click: Test timeout of 30000ms exceeded.
  21 |     }
  22 | }
  23 | 
  24 | 
```