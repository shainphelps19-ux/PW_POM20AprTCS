import {Page,Locator} from '@playwright/test'

export default class CheckoutPage {
    readonly page : Page
    readonly firstName : Locator
    readonly lastName : Locator
    readonly postalCode : Locator
    readonly continueBtn : Locator
    readonly totalValue : Locator


    constructor(page : Page){
        this.page = page 
        this.firstName = this.page.locator('[data-test="firstName"]')
        this.lastName = this.page.locator('[data-test="lastName"]')
        this.postalCode = this.page.locator('[data-test="postalCode"]')
        this.continueBtn = this.page.locator('[data-test="continue"]')
        this.totalValue = this.page.locator('[data-test="total-label"]')

    }
    async checkoutInfo(strUser: string, strPwd: string, strPostalCode: string) {
        await this.firstName.fill(strUser)
        await this.lastName.fill(strPwd) 
        await this.postalCode.fill(strPostalCode)  
        await this.continueBtn.click()
        
    }

    async totalCheckoutValue(){
        
        
    }
}