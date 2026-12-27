import { MultipleTab } from "../pages/MultipleTabpage";
import {test,expect} from "@playwright/test";

test.describe("multiple tab",()=>{
    test("Multiple tabs",async({page})=>{
        const MultipleTabObj = new MultipleTab(page);
        await MultipleTabObj.DemoqaNavigation();
        await MultipleTabObj.ElementsOption();
        await MultipleTabObj.WindowsSubMenu();
        await MultipleTabObj.clickNewTab();
        await expect(MultipleTabObj.textContentNewTab()).toBeVisible();
        await expect(MultipleTabObj.newTabTitle()).toHaveURL("https://demoqa.com/sample");
        //await expect(text).toBeVisible();
    })

    test("New Window handle",async({page})=>{
        const MultipleWindowObj = new MultipleTab(page);
        await MultipleWindowObj.DemoqaNavigation();
        await MultipleWindowObj.ElementsOption();
        await MultipleWindowObj.WindowsSubMenu();
        await MultipleWindowObj.clickNewWindow();
        await expect(MultipleWindowObj.textContentNewWindow()).toBeVisible();
        await expect(MultipleWindowObj.titleContentNewWindow()).toHaveURL("https://demoqa.com/sample");
        //await expect(MultipleWindowObj.titleContentNewWindow()).toHaveTitle("demoqa.com/sample");

    })

    test("new tab message",async({page})=>
    {
        const MultipleWindowMsgObj = new MultipleTab(page);
        await MultipleWindowMsgObj.DemoqaNavigation();
        await MultipleWindowMsgObj.ElementsOption();
        await MultipleWindowMsgObj.WindowsSubMenu();
        await MultipleWindowMsgObj.newWindowWithMessage();
        //await expect(MultipleWindowMsgObj.newWindowMsgGetInnerText()).toHaveText("Knowledge increases by sharing but not by saving. Please share this website with your friends and in your organization.");
        const body =await MultipleWindowMsgObj.newWindowMsgGetInnerText().innerText();
        console.log(body);

    })
})