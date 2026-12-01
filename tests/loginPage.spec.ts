import {test,expect} from '@playwright/test';
import { Loginpage } from '../pages/loginpage';

test('verify login',async({page})=>{

    const loginpage = new Loginpage(page);
    console.log("value");
    await loginpage.navigateToAmazon();
    //await loginpage.clickContinueShopping();
    await loginpage.signindropdownarrow();
    await loginpage.clicksigninbutton();
    console.log(await expect(page.getByText("Sign in or create account")).toBeVisible());
}
)
