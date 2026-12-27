import {Page,Locator} from "@playwright/test"

export class DropdownDemoQa{
    readonly page:Page;
    readonly selectElementsOption:Locator;
    readonly selectWidgets:Locator;
    readonly MenuOption:Locator;
    readonly SelectDropdown:Locator;
    readonly SelectOption:Locator;
    readonly SelectValueDropdown:Locator;
    readonly SelectValue:Locator;
    readonly SelectColor:Locator;
    readonly MultiSelectColorDropdown:Locator;
    readonly MultiSelectGreenColorOption:Locator;
    readonly MultiSelectBlueColorOption:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.selectElementsOption=page.locator(".card-body").filter({hasText:"Elements"});
        this.selectWidgets=page.locator(".element-group").filter({hasText:"Widgets"});
        this.MenuOption=page.locator(".text").filter({hasText:"Select Menu"});
        this.SelectDropdown=page.locator("#react-select-2-input");
        this.SelectOption=page.locator(".css-1nmdiq5-menu").filter({hasText:"Group 1, option 2"});
        this.SelectValueDropdown=page.locator("#react-select-3-input");
        this.SelectValue=page.locator(".css-1nmdiq5-menu").filter({hasText:"Mr."});
        this.SelectColor=page.locator("#oldSelectMenu");
        this.MultiSelectColorDropdown=page.locator("#react-select-4-input");
        this.MultiSelectGreenColorOption=page.locator(".css-1nmdiq5-menu").filter({hasText:"Green"});
        this.MultiSelectBlueColorOption=page.locator(".css-1nmdiq5-menu").filter({hasText:"Blue"});
    }

    async DemoqaNavigation():Promise<void>
    {
        await this.page.goto("https://demoqa.com");
    }

    async ClickElementsOption():Promise<void>
    {
        await this.selectElementsOption.click();
    }

    async SelectWidgetOption():Promise<void>
    {
        await this.selectWidgets.click();
    }

    async SelectMenuOption():Promise<void>
    {
        await this.MenuOption.click();
    }
    async FillDropdownValues():Promise<void>
    {
        await this.page.mouse.wheel(0,-500);
        await this.SelectDropdown.click();
        await this.SelectOption.click();
        await this.SelectValueDropdown.click();
        await this.SelectValue.click();
        await this.SelectColor.selectOption("2");
        await this.MultiSelectColorDropdown.click();
        await this.MultiSelectGreenColorOption.click();
        //await this.MultiSelectColorDropdown.click();
        await this.MultiSelectBlueColorOption.click();
        await this.page.screenshot({path:"Screenshot.png"});
    }




}