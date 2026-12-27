import {Page,Locator} from "@playwright/test";

export class DropDownPage{
    readonly page:Page;
    readonly dropDownField:Locator;
    

    constructor(page:Page)
    {
        this.page=page;
        this.dropDownField=page.locator("#dropdown");
        
    }

    async siteNavigation(): Promise<void>
    {
        await this.page.goto("https://the-internet.herokuapp.com/dropdown");
    }

    async dropDownFieldselection():Promise<void>{
        await this.dropDownField.click();
    }
    async selectOptionFromList():Promise<void>
    {
        await this.dropDownField.selectOption("2");
    }
}