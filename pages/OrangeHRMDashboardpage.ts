import {Page,Locator} from "@playwright/test"

export class OrangeHrmDashboardPage{
     
    readonly page:Page;
    readonly profileClick:Locator;
    readonly logoutButton : Locator;
    

    constructor(page:Page){
        this.page = page;
        this.profileClick= page.locator(".oxd-userdropdown-img");
        this.logoutButton= page.getByRole("menuitem",{name:"Logout"});
    }

    async orangeHrmSiteNavigation():Promise<void>
    {
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    }

    async clickProfileMenu():Promise<void>{
        await this.profileClick.click();
    }

    async clickLogoutMenu():Promise<void>
    {
        await this.logoutButton.click();
    }
}