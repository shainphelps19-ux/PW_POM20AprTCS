import {Page,Locator} from '@playwright/test'

export default class CartPage{
    readonly page : Page
    readonly items : Locator
    readonly contBtn : Locator
    readonly chkoutBtn : Locator


    constructor(page: Page ){
        this.page = page
        this.items = this.page.locator('div.cart_item')
        this.contBtn = this.page.getByRole('button',{name :'Continue Shopping'})
        this.chkoutBtn = this.page.getByRole('button',{name :'Checkout'})
    }

    //Actions
    //ContinueShopping
    //checkout
    //removeitem

    async checkout(){
        await this.chkoutBtn.click()
         }

    async isItemsAdded(): Promise <Locator> {
        return this.items


    }


    }
    

