import {test, expect} from '@playwright/test';
import { ProductPage } from '../pages/ProductsPage';
import { ShoppingCartPage } from '../pages/ShoppingCartPage';
import { HomePage } from '../pages/HomePage';


test.describe('Shopping Cart Page', () => {
 let homePage: HomePage
 let productPage: ProductPage;
 let shoppingCartPage : ShoppingCartPage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        productPage = new ProductPage(page);
        shoppingCartPage = new ShoppingCartPage(page);
        await homePage.navigateToHomePage();
    });

    test('Verify that a product added to the cart appears correctly in the Shopping Cart', async({page})=>{
        await homePage.searchProducts("Hammer");
        await productPage.clickProduct("Hammer");
        await productPage.clickAddToCart();
        await shoppingCartPage.clickShopingCart();

        const productName = await shoppingCartPage.getProductName();
        expect(productName).toBe("Hammer");

        const quantity:number = await shoppingCartPage.getQuantity();
        expect(quantity).toBe(1);

        const price:number = await shoppingCartPage.getPrice();
        expect(price).toBe(12.58);
        
        await shoppingCartPage.verifyCheckoutButton();

    })

    test('Verify that a quantity and total price gets updated to the cart appears correctly in the Shopping Cart', async({page})=>{
        await homePage.searchProducts("Hammer");
        await productPage.clickProduct("Hammer");
        await productPage.increaseQuantity(2);
        await productPage.clickAddToCart();
        await shoppingCartPage.clickShopingCart();

        const quantity:number = await shoppingCartPage.getQuantity();
        expect(quantity).toBe(3);

        const price:number = await shoppingCartPage.getPrice();
        expect(price).toBe(12.58);
        
        const expectedPrice:number = Number((quantity * price));
        
        const cartTotal = await shoppingCartPage.getTotalPrice();
        expect(cartTotal).toBe(expectedPrice);

    })

    test('Verify user can remove item from cart and cart becomes empty', async({page})=>{
        await homePage.searchProducts("Hammer");
        await productPage.clickProduct("Hammer");
        await productPage.clickAddToCart();
        await shoppingCartPage.clickShopingCart();
        await shoppingCartPage.removeProduct();
        const emptyMessage = await shoppingCartPage.checkCartIsEmpty();
        expect(emptyMessage).toBe("The cart is empty. Nothing to display."); 
    })


    

})