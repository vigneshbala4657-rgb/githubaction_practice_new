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
      - generic [ref=e109]:
        - heading "Browser Windows" [level=1] [ref=e110]
        - button "New Tab" [active] [ref=e112] [cursor=pointer]
        - button "New Window" [ref=e114] [cursor=pointer]
        - button "New Window Message" [ref=e116] [cursor=pointer]
      - iframe [ref=e120]:
        - generic [ref=f6e2]:
          - link [ref=f6e4] [cursor=pointer]:
            - /url: https://adclick.g.doubleclick.net/pcs/click?xai=AKAOjstDJM3tnzUzF57OswJYXgbvAFP-SfMwd6JwKg0HHfHukikIvGr04s2XX_L-b65rYdSX64gXlDdd17p2QNJuL3jC8ez7wZUsZGTRATedxD-pGrjVmRMIjhNvxl9aBfYpkHOoMWRy18zwxKERPggcqxNJG2InW3z6XZ7Pz2-RNVSxcgDhyG-VeNfBmIttwN6icHWVpC3BF0xRsD9OwSKyZkPVa9GXS-WV4KnfcXBIS1eKsEDr29emkIf4OLbfWdvVV0naA59Eh8KL20U4Ci3PeZ5tjX_He0kzXjt93RbphiQUIJ_gHQ4DIWw-86J14BXGm2aenqIB_n86L6D2oWnhNIPH8AwjZ93cdurn9Kpl9FCeOs3Ypd0wyPOjta3Fr3RFbcnhUyqLnPKsBBg5eMvwFOvUVviWwJ0T0zH1Vf29OP1_etBOUJUbIvHanyMdk3sSEazqnlWaaLlgoc8Fqzx_zV6SBxQcqbF23zBc6uPBEZzpBx__Rb0Src85N1Gge0uJlhSZ9ct8TsgCIlyhRUUwmzDKRv5azFs43HINMKSNq__ybyKNjWwpZuvPGkZdNagxwvP6U5B5IKNdmR8IY95D4Dord5INtMee0cFkJ-VI8hqQoN_5BaGXoj2Eek6dKeFQCtn7wO7OGSCFZTi_hWxCw852mbP8-3QulJsruhZVqzsH2HlmJVsQ9XH1ey86teLDsJXAZK1tXzJENxpDguCN1DgL53-mjy7gZsq34QKnalBhYcGEVam-Msz3BWBBOSgpoYokL3hP4Az-0StrX0x4WX0tZAjMDYA27KFn7zksFGyWlDiKsgDn9RBcHsYPR3MluTzpeFAZlx2F6yN0e4IzgBTWd4KBeprv23aGbX785QN5RrsHwIfGYlLb5hYMKRDlJ3AUQ3JxeRTZsbbFkv6RG_FgEl7loRP_dY5YIFe6Wh59uVTYWAK8FfRx6swBLhMSuvbgTg7-iBDaVo2mNHrQV4muMSjPAT07wLix7aASFrWaKso17gyZQAe2Asy_6CC0jdmrELvdxRk2HVOMvMmgKfTV2_QxL89XtAnwrE_bEVwqoGy-HyhI4c6KUgIumo--SuK_Ix2_7_fQ9xaHghIzNUwROhRlKiD-3Es34zxcwL9F8YVmg742-lHemT7ErO9O44vyTrrrC6LG6OoAyPK5c8yKYRxOxDCQxhEbrlIxooMOPIPbDtKWZremFpbMkvpsczjnK38pDEckRDiLkD_c66pM8En2mK4Gr2ljgC0GJNiZj_P77yidu5ctUjaVF7TrS6SRdOKpgm4ot4PpWO_kIwqJ1p0E5He_PJ4lYkiy9C92zpuYVdqgoTKZCLbLu4BiOK-gJR2QEhtWUqQ6tOlG-FRBYpZmPK-k-eCcN9_UlnCg5g07tkVImxAVWxaFEhpN1SlfOPiHCk17f60maO-g8qLc-zDZXhk_pJ_wr28hi3nU9JwdR83vlMN_lGMElLJsXg57l3F5AjRi4YLbyMeVdobWgc25rr0KJD4ED-R0MEaeziVZYeQrdCedeOUYbLW_O0VpIa51lxbxV6xPxC7zJDZppsbHGVs6icZ-_ou55y4KbUsxGXJt8LtXsXphFEqz8sCk-u6hrPYkCWRY7UlP4vk4WC75qNh-EFnFTnLJnLnPuxVwY37EYQORmEnB-ffa3Udp5hbburUZGknj3UDMeR2sBLLsNWp47ketO2onAnn7-SBmE_V6XyJjtsTI07T5XFVH8DburLeSqEbLap35yJNmqI7unxI8qEM9uqw2RxbcPqmPRpXUwGxcioFx_MOSxuAn6UlXrHYfO6ZhR61edyPanshfaAfFZYT6ge0hItmqo114Xy1GJ66xHLcEJNglWOulDFqxhWZYsjOfluRhlmHjaevNaG8Sk3PSANVSdYf6-dh8V2MaADk3F7D74WwyU8BgrqQeKER43kQZiCdSoNzo_aK_9xCV5qU-Vzj1VE0l0gud5quDpH-MUq_Me888CtNFY07Bxb2tFnS4ZHzc5O-mCA&sai=AMfl-YTOYm3iZw3PVUIZWAKAdquyur_rMRieiKO00o4XMUo3pzjtYr81qScBwgPcDNUR0WgGFkSXsA7vIxElRsN2WOZESMTJ1eThB2LxEuSFR89h_EyhKoGWh8mRqs5Wmrac-li2BS8ispmbjNNZI9KT0Ljw2Ajk4r5YwPpFXgQKTp4yg_lVQmWEPTxzHYm016rYot6462Hq3NfGIQZSm3ClFLnLTwpx0TPNqB8Dm3mBJ4owvUe3UOBtny-nInN_OSXdRtYKWwLkIzhijd3QK3pA6Kt3XgdxGSsvfN6xL9e3JOLoacXwkLubLWKRlrMUlEK2wcb9KU3Qjd7F6rVNfBOMFWgHqz3Vl12wsEbt-q3mB_wjspUHNWzicuGrmkhGDepOXpSFb_x5JqbH-it-xzQWh9k4209cWe_zLuwzCTDSe6z9WAqDPm4-EduQ9fSbNRjMFtbJbpdaj8iNPgX0C2YKVsx2ugt5qDxAUw8oi88oGtg2OZfyuTYS1S-f7e6SRvzlQWjKispOQ_DZVTWX9ycUXO_ZUbv83R87_XC6Kr2ucehwtC0pplZPQrVu7-IXg-T7M7980_gVXU1I1tsVsjxP-6-wyPgakMZI_1Iu0o5EiZ_gq9G1mGtu8vXzHYJlPMAQKvH56EcI4TCQ6zjy6TDM0SE7Ejmzi5DQabWL3lnryL3UYEDmlYKa48inYhgyFkKT_7SLX8r5Nht1q-hdx4vTkO8ADuUniaudcTpMpVMFOG09ngB3iLg2T8cTS1Tcp-pplh7OYhQ3EJXN5Z6yUup1w2NKYgr6AY4Ywic70BG8lAK0jEiThE4kC0PWk_ojf66FDwen4KSVWX3-UxrccFerPo7EWqjgOhOqcSfiaouS5pRrvDdbLfNASLmHYl_F4zEt1ug1Y2sItMKWMAISBo-R-vUo5Tz10t18xGuU22_Y_w5omBSF3LHDt9Q-JWasFcVSV6Zlu7LhqBbWUFwOXWPw7wI4ZzygFCLLYgZJ8S1E37uJQEkEzlSXzT6Su7uUyIEUuFKkaPVc2U79eBGyGI9L_2k3E3HABHDfXfoXkuUWKAVmqrZVKOGj&sig=Cg0ArKJSzIHg2ml9ZoLi&fbs_aeid=%5Bgw_fbsaeid%5D&urlfix=1&adurl=https://www.lenovo.com/in/en/d/deals/business/%3FvisibleDatas%3D4374%253AAll%252520Intel%2525C2%2525AE%252520Processors%26cid%3Din:display:dvnp4z%26dclid%3D%25edclid!%26gad_source%3D7%26gad_campaignid%3D24310912987
            - img "Advertisement" [ref=f6e5]
          - generic [ref=f6e6]:
            - generic:
              - generic [ref=f6e7] [cursor=pointer]
              - button [ref=f6e12] [cursor=pointer]
  - contentinfo [ref=e126]:
    - generic [ref=e127]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```