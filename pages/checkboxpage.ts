import {Page,Locator} from "@playwright/test";
import { demoData } from "../test-data/demoData";

export class CheckBox{
           readonly page:Page;
           readonly checkBoxMenu;
           readonly checkBox;
           readonly expandPlusIcon;
           readonly DesktopCheckBox;
           readonly DesktopExpandPlusIcon;
           readonly SelectNotes;
           readonly SelectCommands;


           constructor(page:Page)
           {
           this.page=page;
           this.checkBoxMenu = page.locator('#item-1', {hasText:'Check Box'}).locator('.text')
           //this.checkBox=page.locator("//span[@role='checkbox']");
           this.expandPlusIcon=page.locator(".rc-tree-switcher.rc-tree-switcher_close");
           this.DesktopCheckBox=page.locator("//span[@aria-lable='Select Desktop']");
           this.DesktopExpandPlusIcon=page.locator(".rc-tree-switcher.rc-tree-switcher_close");
           this.SelectNotes=page.locator("//span[@aria-label='Select Notes']");
           this.SelectCommands=page.locator("//span[@aria-label='Select Commands']");
           }

           async selectCheckBoxMenu():Promise<void>
           {
               await this.checkBoxMenu.click();
           }
           async clickCheckBox():Promise<void>
           {
            await this.checkBox.click();
           }
           async clickExpandPlusIcon():Promise<void>
           {
            await this.expandPlusIcon.click();
           }
           async clickDesktopCheckBox():Promise<void>
           {
            await this.DesktopCheckBox.click();
           }
           async clickDesktopExpandPlusIcon():Promise<void>
           {
            await this.DesktopExpandPlusIcon.click();
           }
           async clickSelectNotes():Promise<void>
           {
            await this.SelectNotes.click();
           }
           async clickSelectCommands():Promise<void>
           {
            await this.SelectCommands.click();
           }


}