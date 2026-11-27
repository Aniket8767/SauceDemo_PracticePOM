import {test, expect} from '@playwright/test'
import { LoginAction } from "../PageAction/LoginPageAction.spec"
import { AddTocartAction } from '../PageAction/AddToCartAction.spec'


test.describe('Login Test', ()=> {

    test('valid login test', async({page})=>{
        const loginaction = new LoginAction(page)

        const addtocartaction = new AddTocartAction(page)

        await loginaction.launchbrowser('https://www.saucedemo.com/')
        await loginaction.waitforsecond(1)
        await loginaction.enterusername('standard_user')
        await loginaction.waitforsecond(1)
        await loginaction.enterpassword('secret_sauce')
        await loginaction.waitforsecond(1)
        await loginaction.login()

        await addtocartaction.addtocart()
        await addtocartaction.waitforsecond(1)
        await addtocartaction.basket()
        await addtocartaction.waitforsecond(1)
        await addtocartaction.out()
        await addtocartaction.waitforsecond(1)
        await addtocartaction.first('aniket')
        await addtocartaction.waitforsecond(1)
        await addtocartaction.last('waghmare')
        await addtocartaction.waitforsecond(1)
        await addtocartaction.code('1234')
        await addtocartaction.waitforsecond(1)
        await addtocartaction.cont()
        await addtocartaction.waitforsecond(1)
        await addtocartaction.fin()
        await addtocartaction.waitforsecond(1)
        await addtocartaction.thanks('Thank you for your order!')
        await addtocartaction.waitforsecond(1)





        
        
    })
})