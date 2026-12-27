import {Page,Locator} from "@playwright/test";

export class DemoGuruPage{
    readonly page:Page;
    readonly tableselection:Locator
    readonly datatablerow:Locator
    readonly selectrow:Locator


    constructor(page:Page)
    {
        this.page=page;
        this.tableselection = page.locator('//tr[.//td[normalize-space()="Kwality"]]');
        this.datatablerow = page.locator('table#myTable tr');
        this.selectrow = this.datatablerow.
                                            filter({hasText:"Airi Satou"}).locator(".dt-select-checkbox");

        
    }

    async navigateToDemoGuru():Promise<void>
    {
        await this.page.goto("https://demo.guru99.com/test/web-table-element.php");
    }

    async tableSelection():Promise<void>
    {
        await this.tableselection.click();
    }

    async navigatetodatatables():Promise<void>
    {
        await this.page.goto("https://datatables.net/");
    }

    async tableSelectionDatatables():Promise<void>
    {
        await this.selectrow.click();
    }
    async entiretablecontent():Promise<void>{
        const rows = await this.datatablerow.allTextContents();
        console.log(rows);
    }
}

