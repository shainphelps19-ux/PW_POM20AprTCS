import {Page,Locator} from '@playwright/test'
import {items} from '../testData/items.json'

export default class ProductListPage{
    readonly page: Page
    //readonly item1: Locator
    //readonly item2: Locator
    readonly addtoBtn: Locator
    readonly backToProd: Locator
    readonly removeItem1: Locator
    readonly cartLink: Locator
    readonly heading: Locator


    constructor(page: Page){
        this.page = page
        //this.item1 = this.page.getByAltText('Sauce Labs Backpack')
        //this.item2 = this.page.getByAltText('Sauce Labs Bolt T-Shirt')
        this.addtoBtn = this.page.getByRole('button',{name:'Add to cart'})
        this.backToProd = this.page.getByRole('button',{name:'Back to products'})
        this.removeItem1 = this.page.locator('[data-test="remove"]')
        this.cartLink = this.page.locator('[data-test="shopping-cart-link"]')
        this.heading = this.page.getByText('Products')

    }

    //additems
    //viewcart
//     async addItemsToCart() {
//         await this.item1.click()
//         await this.addtoBtn.click()
//         await this.backToProd.click()
//         //item2
//         await this.item2.click()
//         await this.addtoBtn.click()
//         await this.backToProd.click()
//     }
//     async viewCartPage(){
//         await this.cartLink.click()
//     }
// }
   
        async addItemToCart(itemName:string){
            const item = this.page.getByAltText(`${itemName}`)
            await item.click()
            await this.addtoBtn.click()
            await this.backToProd.click()
        }
        async viewCartPage(){
            await this.cartLink.click()
        }

        async isUserValid():Promise<Locator>{
            return this.heading
        }






}

