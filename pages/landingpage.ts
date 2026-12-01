import {Page,Locator} from '@playwright/test';

export class LandingPage{
            readonly page:Page;
            readonly username:Locator;
            readonly password:Locator;
            readonly loginbutton:Locator;
            readonly logoutbutton:Locator;

        constructor (page:Page){
                     this.page = page;
                     this.username=page.locator("#username");
                     this.password=page.locator("#password");
                     this.loginbutton=page.getByRole('button',{name:'Login'});
                     this.logoutbutton=page.getByRole('link',{name:'Logout'});
                    }
                    async navigatetolandingpage()
                    {
                        await this.page.goto("https://the-internet.herokuapp.com/login?utm_source=chatgpt.com");
                    }
                    async login(username:string,password:string)
                    {
                        await this.username.fill(username);
                        await this.password.fill(password);
                        await this.loginbutton.click();
                        await this.logoutbutton.click();
                    }

}