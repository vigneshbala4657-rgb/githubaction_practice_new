import {test,expect} from "@playwright/test";

test.describe("playlab",()=>{
    test("login playlab",async({page})=>{
        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        await page.getByRole("textbox",{name:'username'}).fill("Admin");
        await page.getByRole("textbox",{name:'password'}).fill("admin123");
        await page.getByRole("button",{name:'Login'}).click();
        await expect(page.locator('.oxd-topbar-header-breadcrumb >> .oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module')).toHaveText("Dashboard");
        //await expect(page.getByText("Dashboard")).toBeVisible();
    })
})