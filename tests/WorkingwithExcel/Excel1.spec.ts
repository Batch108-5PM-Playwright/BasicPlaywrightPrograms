import {test , expect} from '@playwright/test'
import myexcel from 'xlsx'

test("Reading Data from Excel", async({page})=>
{
    function readExcel(fpath : string, sname : string)
    {
        const wb = myexcel.readFile(fpath);
        const ws : any = wb.Sheets[sname];
        const exceldata = myexcel.utils.sheet_to_json(ws , {header : 1});
        return exceldata;
    }

    const empPrint = readExcel("./EmpData/EmpInfo.xlsx", "CompanyName");

    console.log(empPrint);



})

