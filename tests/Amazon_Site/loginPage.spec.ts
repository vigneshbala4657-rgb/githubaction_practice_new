import {test,expect} from '@playwright/test';
import { Loginpage } from '../../pages/loginpage';


test.describe('Login Page',()=> {
    test.describe.configure({mode:'parallel'});
test('verify login',async({page})=>{

    const loginpage = new Loginpage(page);
    console.log("value");
    await loginpage.navigateToAmazon();
    await loginpage.clickContinueShopping();
    await loginpage.signindropdownarrow();
    await loginpage.clicksigninbutton();
    console.log(await expect(page.getByText("Sign in or create account")).toBeVisible());
    await page.close();
}
)

test('verify login two',async({page})=>{

    const loginpage = new Loginpage(page);
    console.log("value");
    await loginpage.navigateToAmazon();
    await loginpage.clickContinueShopping();
    await loginpage.signindropdownarrow();
    await loginpage.clicksigninbutton();
    console.log(await expect(page.getByText("Sign in or create account")).toBeVisible());
    await page.close();
})

})