import {test,expect} from "@playwright/test"
import { DropdownDemoQa } from "../pages/demoqa_dropdownpage"

test.describe("dropdowndemoqa",()=>{
    test("demoqa_dropdown",async({page})=>{
        const dropdown = new DropdownDemoQa(page);
        await dropdown.DemoqaNavigation();
        await dropdown.ClickElementsOption();
        await dropdown.SelectWidgetOption();
        await dropdown.SelectMenuOption();
        await dropdown.FillDropdownValues();
    })
})