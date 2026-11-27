
import { BaseClass } from "../BaseLibrary/BaseLibrary.spec";

export class AddTocartObject extends BaseClass{

    constructor(page, expect){

        super(page,expect)

        this.adtokart = this.page.locator("xpath=//button[@data-test='add-to-cart-sauce-labs-backpack']")
        this.cart = this.page.locator("xpath=//a[@class='shopping_cart_link']")
        this.checkout=this.page.locator("xpath=//button[@class='btn btn_action btn_medium checkout_button ']")
        this.firstname=this.page.locator("xpath=//input[@placeholder='First Name']")
        this.lastname=this.page.locator("xpath=//input[@placeholder='Last Name']")
        this.postalcode=this.page.locator("xpath=//input[@placeholder='Zip/Postal Code']")
        this.continue=this.page.locator("xpath=//input[@class='submit-button btn btn_primary cart_button btn_action']")
        this.finish=this.page.locator("xpath=//button[@class='btn btn_action btn_medium cart_button']")
        this.thankyou=this.page.locator("xpath=//h2[@class='complete-header']")


    }
}