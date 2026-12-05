import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/ProductsPage';
import { HomePage } from '../pages/HomePage';

test.describe('Product Page', () => {
    let homePage: HomePage;
    let productPage: ProductPage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        productPage = new ProductPage(page)
        await homePage.navigateToHomePage();
    });

    test("Verify that clicking a product from the Home Page opens its correct Product Details Pag", async ({ page }) => {
        await homePage.searchProducts("Hammer");
        await productPage.clickProduct("Hammer")
        const prodName = await productPage.getProductName();
        console.log(prodName?.trim());
        expect(prodName.trim()).toBe("Hammer");
        await productPage.verifyAddToCartVisible();
        await productPage.isPriceDisplayed();

    })



})