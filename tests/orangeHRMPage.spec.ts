import {test,expect} from "@playwright/test"
import { OrangeHrmDashboardPage } from "../pages/OrangeHRMDashboardpage"

test.describe("Orange HRM application",()=>{
    test("Dashboard navigation",async({page})=>
    {
           const OrangeHRMObj = new OrangeHrmDashboardPage(page);
           await OrangeHRMObj.orangeHrmSiteNavigation();
    })

    test("Login and Logout",async({page})=>
    {
        const OrangeHRMObj = new OrangeHrmDashboardPage(page);
        await OrangeHRMObj.orangeHrmSiteNavigation();
        await OrangeHRMObj.clickProfileMenu();
        await OrangeHRMObj.clickLogoutMenu();
    })
})