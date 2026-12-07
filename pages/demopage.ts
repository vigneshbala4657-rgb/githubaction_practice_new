import {Page,Locator} from '@playwright/test';
import { demoData } from '../test-data/demoData';
import {config} from '../config/environment';

export class DemoPage
{
    readonly page:Page;
    readonly clickelementsoption;
    readonly clicktextboxoption;
    readonly fullname;
    readonly email;
    readonly currentaddress;
    readonly permanentaddress;
    readonly submitbutton;
    readonly validatename;
    readonly validateemail;
    readonly validatecurrentaddress;
    readonly validatepermanentaddress;
    
    constructor (page:Page)
    {
        this.page=page; 
        this.clickelementsoption=page.getByText("Elements");
        this.clicktextboxoption=page.locator("//a[@href='/text-box']");
        this.fullname=page.getByPlaceholder("Full Name");
        this.email=page.locator("#userEmail");
        this.currentaddress = page.getByPlaceholder("Current Address");
        this.permanentaddress = page.locator("#permanentAddress");
        this.submitbutton=page.getByRole('button',{name:'Submit'});
        this.validatename=page.locator("#output").locator("#name");
        this.validateemail=page.locator("//div[@id='output']//p[@id='email']");
        this.validatecurrentaddress=page.locator("//div[@id='output']//p[@id='currentAddress']");
        this.validatepermanentaddress=page.locator("//div[@id='output']//p[@id='permanentAddress']");
    }
    async navigateToDemoSite():Promise<void>{
            await this.page.goto(process.env.DemoURL!);
    }
    async clickOnElements():Promise<void>
    {
        await this.clickelementsoption.click();
    }

    //TextBox
    async clickTextBox():Promise<void>{
        await this.clicktextboxoption.click();
    }

    async fillFullNameField():Promise<void>
    {
        await this.fullname.fill(demoData.fullName);
    }

    async fillUserEmail():Promise<void>
    {
        await this.email.fill(config.email!);
    }

    async fillCurrentAddress():Promise<void>{
        await this.currentaddress.fill(demoData.currentaddress);
    }

    async fillPermanentAddress():Promise<void>
    {
        await this.permanentaddress.fill(demoData.permanentaddress);
    }
    async clickSubmitButton():Promise<void>
    {
        await this.submitbutton.click();
    }
    async validateNameValue():Promise<void>
    {
        console.log(await this.validatename.innerText());
    }
    async validateEmailValue():Promise<void>
    {
        console.log(await this.validateemail.innerText());
    }
    async validateCurrentAddressValue():Promise<void>
    {
       console.log(await this.validatecurrentaddress.innerText());
    }
    async validatePermanentAddressValue():Promise<void>
    {
       console.log(await this.validatepermanentaddress.innerText());
    }
}
