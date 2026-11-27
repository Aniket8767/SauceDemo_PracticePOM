import { expect } from "@playwright/test"
import { AddTocartObject } from "../PageObject/AddToCartObject.spec"




export class AddTocartAction extends AddTocartObject{

    async addtocart(){
        await this.adtokart.click()
    }

    async basket(){
        await this.cart.click()
    }

    async out(){
        await this.checkout.click()
    }

    async first(firstname){
        await this.firstname.fill(firstname)
    }

    async last(lastname){
        await this.lastname.fill(lastname)
    }

    async code(number){
        await this.postalcode.fill(number)
    }

    async cont(){
        await this.continue.click()
    }

    async fin(){
        await this.finish.click()
    }

    async thanks(expectedtext){
        await expect(this.thankyou).toHaveText(expectedtext)    }
    
}