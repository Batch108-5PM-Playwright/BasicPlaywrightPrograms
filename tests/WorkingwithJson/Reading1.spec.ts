import {test , expect} from '@playwright/test'
import jsondata from 'fs'

test("Reading Json Data", async({page})=>
{
    const jdata = JSON.parse(jsondata.readFileSync('./MyJson/EmpInfo.json' , 'utf-8'));

    console.log(jdata.DOB);


})