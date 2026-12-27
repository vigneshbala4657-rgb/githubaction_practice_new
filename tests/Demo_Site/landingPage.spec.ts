import {test,expect} from '@playwright/test';
import { LandingPage } from '../../pages/landingpage';

test('verify login',async({page})=>{
    const landingpage = new LandingPage(page);

    await landingpage.navigatetolandingpage();
    console.log("loaded");
    await landingpage.login("tomsmith","SuperSecretPassword!");
})
{
    
}