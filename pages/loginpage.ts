import {Page,Locator} from '@playwright/test';

export class Loginpage{
    readonly page:Page;
    readonly continueshopping;
    readonly signindropdown;
    readonly signinbutton; 
    //readonly username:Locator;
    //readonly Password:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.continueshopping=page.getByRole('button',{name:'Continue shopping'});
        this.signindropdown=page.getByLabel("Expand Account and Lists");
        this.signinbutton=page.getByText("Sign in123").nth(1);
        //this.username=page.locator();
        //this.Password=page.locator;

    }
    async navigateToAmazon():Promise<void>
    {
        await this.page.goto("https://www.amazon.in");
    }
    async clickContinueShopping():Promise<void>
    {
        await this.continueshopping.click();
    }
    async signindropdownarrow():Promise<void>
    {
        await this.signindropdown.click();
    }
    async clicksigninbutton():Promise<void>
    {
        await this.signinbutton.click();
    }

}
