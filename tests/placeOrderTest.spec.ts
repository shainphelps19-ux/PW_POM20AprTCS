import {test,expect} from '@playwright/test'
import LoginPage from '../pages/LoginPage'
import ProductListPage from '../pages/ProductListPage'
import CartPage from '../pages/CartPage'
import CheckoutPage from '../pages/CheckoutPage'
import {items} from '../testData/items.json'

test.describe('PlaceOrder Test......',() => { 

    let loginPage: LoginPage
    let listPage: ProductListPage
    let cartPage: CartPage
    let checkoutPage: CheckoutPage


    test.beforeEach(async ({page}) => {
        await page.goto('/')
        loginPage = new LoginPage(page)
        listPage = new ProductListPage(page)
        cartPage = new CartPage(page)
        checkoutPage = new CheckoutPage(page)

        await loginPage.loginIntoApp('standard_user','secret_sauce')
        await expect(await listPage.isUserValid()).toBeVisible()

    })
    // test('Place Order',async({page})=>{
    //     const listPage = new ProductListPage(page)
    //     await listPage.addItemToCart()
    //     await listPage.viewCartPage()
    // })

    test('Checkout Items',async({page})=>{
        await listPage.addItemToCart(items[0].name)
        await listPage.addItemToCart(items[1].name)
        await listPage.viewCartPage()

        const itemCount = await (await cartPage.isItemsAdded()).count()

        expect(itemCount).toBeGreaterThan(0)
        if(itemCount>0)
        {
        
        await cartPage.checkout()
        
        }

        await checkoutPage.checkoutInfo('Max','Verstappen','600126')
        


        // await page.locator('[data-test="firstName"]').fill('Max')
        // await page.locator('[data-test="lastName"]').fill('Verstappen')
        // await page.locator('[data-test="postalCode"]').fill('600126')
        // await page.locator('[data-test="continue"]').click()
        

        await page.locator('[data-test="finish"]').click()
        await page.waitForTimeout(5000)


        

    })

})         