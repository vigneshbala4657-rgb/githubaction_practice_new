import {Page,Locator} from "@playwright/test"

export class DatePicker{
    
    readonly page:Page
    readonly selectElementsOption:Locator;
    readonly DatePickerMenu:Locator;
    readonly selectWidgets:Locator;
    readonly DatePickerField:Locator;
    readonly DatePickerMonthSelection:Locator;
    readonly DatePickerYearSelection:Locator;
    readonly DatePickerDateSelection:Locator;
    readonly DatePickerFieldTwo:Locator;
    readonly DatePickerSelectYearTwo:Locator;
    readonly DatePickerYearSelectionDropDownTwo:Locator;
    readonly DatePickerSelectMonthDropDownTwo:Locator;
    readonly DatePickerSelectMonthTwo:Locator;
    readonly DatePickerSelectTimeTwo:Locator;
    
    
    constructor(page:Page)
    {
        this.page=page;
        this.selectElementsOption=page.locator(".card-body").filter({hasText:"Elements"});
        this.selectWidgets=page.locator(".element-group").filter({hasText:"Widgets"});
        this.DatePickerMenu=page.locator(".text").filter({hasText:"Date Picker"});
        this.DatePickerField=page.locator("#datePickerMonthYearInput");
        this.DatePickerMonthSelection=page.locator(".react-datepicker__month-select");
        this.DatePickerYearSelection=page.locator(".react-datepicker__year-select");
        this.DatePickerDateSelection=page.locator(".react-datepicker__day.react-datepicker__day--024");
        this.DatePickerFieldTwo=page.locator("#dateAndTimePickerInput");
        this.DatePickerYearSelectionDropDownTwo=page.locator(".react-datepicker__year-read-view--down-arrow");
        this.DatePickerSelectYearTwo=page.locator(".react-datepicker__year-dropdown").filter({hasText:"2025"});
        this.DatePickerSelectMonthDropDownTwo=page.locator(".react-datepicker__month-read-view--down-arrow");
        this.DatePickerSelectMonthTwo=page.locator(".react-datepicker__month-option").filter({hasText:"November"});
        this.DatePickerSelectTimeTwo=page.locator(".react-datepicker__time-list").filter({hasText:"08:30"});  
    } 


    async DemoqaNavigation():Promise<void>
    {
        await this.page.goto("https://demoqa.com",{timeout:100000});
    }

    async ElementsOption():Promise<void>{
          
           await this.selectElementsOption.click();
    }

    async selectWidgetsOption():Promise<void>{
        await this.selectWidgets.click();
    }

    async DatePickerOption():Promise<void>{
        await this.DatePickerMenu.click();
    }

    async DatePickerFieldselection():Promise<void>
    {
        await this.DatePickerField.click();
        await this.DatePickerMonthSelection.selectOption("10");
        await this.DatePickerYearSelection.selectOption("1999");
        await this.DatePickerDateSelection.click();
        await this.DatePickerFieldTwo.click();
        await this.DatePickerYearSelectionDropDownTwo.click();
        await this.DatePickerSelectYearTwo.click();
        await this.DatePickerSelectMonthDropDownTwo.click();
        await this.DatePickerSelectMonthTwo.click();
        await this.DatePickerSelectTimeTwo.click();
    }

}
