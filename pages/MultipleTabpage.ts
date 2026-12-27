import {Page,Locator, BrowserContext} from "@playwright/test"

export class MultipleTab
{
    readonly page:Page;
    readonly context:BrowserContext;
    readonly selectElementsOption:Locator;
    readonly alertsmenu:Locator;
    readonly browserwindows:Locator;
    readonly newTabButton:Locator;
    readonly newWindowButton:Locator;
    readonly newWindowMsgButton:Locator;
    //readonly newWindowMsgInnerText:Locator;

    newTab!:Page;
    newWindow!:Page;
    newWindiowWithMessageTab!:Page;

    constructor(page:Page)
    {
        this.page=page;
        this.context=page.context();
        this.selectElementsOption=page.locator(".card-body").filter({hasText:"Elements"});
        this.alertsmenu=page.locator(".header-text").filter({hasText:"Alerts, Frame & Windows"});
        this.browserwindows=page.locator(".text").filter({hasText:"Browser Windows"});
        this.newTabButton = page.getByRole("button",{name:'New Tab'});
        //this.verifyText=page.getByText("This is a sample pages1234",{exact:true});
        this.newWindowButton = page.getByText("New Window",{exact:true});
        this.newWindowMsgButton = page.getByRole("button",{name:"New Window Message"});
        //this.newWindowMsgInnerText = page.getByText('Knowledge increases by sharing but not by saving. Please share this website with your friends and in your organization.');
    }
     async DemoqaNavigation():Promise<void>
    {
        await this.page.goto("https://demoqa.com",{timeout:200000});
        
    }

    async ElementsOption():Promise<void>{
          
        await this.selectElementsOption.click();
    }
    async WindowsSubMenu():Promise<void>{
        await this.alertsmenu.scrollIntoViewIfNeeded();
        await this.alertsmenu.click();
        await this.browserwindows.click();
    }

    async clickNewTab():Promise<void>
    {
        [this.newTab]= await Promise.all([this.page.waitForEvent('popup'),this.newTabButton.click()])
    }

    textContentNewTab():Locator{
        return this.newTab.getByText("This is a sample page",{exact:true});
    }

    newTabTitle()
    {
        return this.newTab;
    }

    async clickNewWindow():Promise<void>{
        [this.newWindow] = await Promise.all([this.context.waitForEvent('page'),this.newWindowButton.click()]);
    }

    textContentNewWindow():Locator{
        return this.newWindow.getByText("This is a sample page",{exact:true});

    }

    
    titleContentNewWindow(){
        return this.newWindow;
    }

    async newWindowWithMessage():Promise<void>
    {
        [this.newWindiowWithMessageTab] = await Promise.all([this.context.waitForEvent('page'),await this.newWindowMsgButton.click()]);
    }


    newWindowMsgGetInnerText(){
           return this.newWindiowWithMessageTab.getByText("Knowledge increases by sharing but not by saving. Please share this website with your friends and in your organization.");
    }

}


