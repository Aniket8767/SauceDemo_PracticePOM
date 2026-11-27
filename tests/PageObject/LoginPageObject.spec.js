import { BaseClass } from "../BaseLibrary/BaseLibrary.spec";

export class LoginObject extends BaseClass{

    constructor(page, expect){

        super(page,expect)

        this.username = this.page.locator("xpath=//input[@placeholder='Username']")
        this.password = this.page.locator("xpath=//input[@placeholder='Password']")
        this.loginbutton = this.page.locator("xpath=//input[@class='submit-button btn_action']")
    }
}