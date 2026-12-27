import {test, expect } from '@playwright/test';
import {DemoGuruPage} from '../pages/demoGuruPage'

test.describe('Demo guru page',()=>{
   test("Accessing table elements",async({page})=>{
    const demopage = new DemoGuruPage(page);
    await demopage.navigateToDemoGuru();
    await demopage.tableSelection();
   })

   test("tablesselection",async({page})=>{
         const datatables = new DemoGuruPage(page);
         await datatables.navigatetodatatables();
         await datatables.tableSelectionDatatables();
   })

   test("tables",async({page})=>{
         const datatables = new DemoGuruPage(page);
         await datatables.navigatetodatatables();
         await datatables.entiretablecontent();
   })
})