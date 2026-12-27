import {test,expect} from "../fixtures/test-fixtures-elements"
import {DemoPage} from "../pages/demopage"


/*test.beforeEach('verifynavigation',async({page})=>{
const demo = new DemoPage(page);
await demo.navigateToDemoSite();
await page.waitForTimeout(3000);
//await page.mouse.wheel(0,100);
})*/

test.skip("fill textbox",async({launchPage})=>{
const demo1 = new DemoPage(launchPage);
const textboxoption= await launchPage.locator("//a[@href='/text-box']");
await textboxoption.waitFor({state:'visible'});
await launchPage.evaluate(() => {
    window.scrollTo(0, 0);
}); 
await demo1.clickTextBox();
await demo1.fillFullNameField();
await demo1.fillUserEmail();
await demo1.fillCurrentAddress();
await demo1.fillPermanentAddress();
await demo1.clickSubmitButton();
await demo1.validateNameValue();
await demo1.validatePermanentAddressValue();
await demo1.validateEmailValue();
await demo1.validateCurrentAddressValue();

})
