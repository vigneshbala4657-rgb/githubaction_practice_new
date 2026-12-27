import {test,expect} from "@playwright/test"
import {DropDownPage} from "../pages/dropDownPage"

test.describe("Dropdown",()=>{
test("selectOption", async({page})=>{
   const dropdown = new DropDownPage(page);
   dropdown.siteNavigation();
   dropdown.dropDownFieldselection();
   dropdown.selectOptionFromList();

})
})

