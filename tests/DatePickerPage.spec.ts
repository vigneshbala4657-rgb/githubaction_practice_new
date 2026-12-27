import {test,expect} from "@playwright/test"
import { DatePicker } from "../pages/DatePickerpage"

test.describe("datepicker test",()=>{

    test("datepicker",{tag:"@smoke"},async({page})=>{

        const DatePickerobj = new DatePicker(page);
        await DatePickerobj.DemoqaNavigation();
        await DatePickerobj.ElementsOption();
        await DatePickerobj.selectWidgetsOption();
        await DatePickerobj.DatePickerOption();
        await DatePickerobj.DatePickerFieldselection();
    })

})