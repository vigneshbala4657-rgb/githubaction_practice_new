import {test as base, expect,Page } from '@playwright/test';
import { DemoPage } from '../pages/demopage';


type MyFixtures={
      launchPage: Page;
};

export const test = base.extend<MyFixtures>({
     launchPage: async ({page},use)=> {
        
        //await page.goto("https://demoqa.com");
        const launchPage = new DemoPage(page);
        launchPage.navigateToDemoSite();
        launchPage.clickOnElements();
        //await page.getByText("Elements").click()
        await use(page);

}});

export{expect};

