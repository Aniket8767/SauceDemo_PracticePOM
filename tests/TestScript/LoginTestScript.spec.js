import {test, expect} from '@playwright/test'
import { LoginAction } from "../PageAction/LoginPageAction.spec"


test.describe('Login Test', ()=> {

    test('valid login test', async({page})=>{
        const loginaction = new LoginAction(page)
        await loginaction.launchbrowser('https://www.saucedemo.com/')
        await loginaction.waitforsecond(1)
        await loginaction.enterusername('standard_user')
        await loginaction.waitforsecond(1)
        await loginaction.enterpassword('secret_sauce')
        await loginaction.waitforsecond(1)
        await loginaction.login()
        
        
    })
})