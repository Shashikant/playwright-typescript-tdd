
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Home Page', () => {

    let homePage: HomePage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        await homePage.navigateToHomePage();
    });

    test('Verify homepage is accessible', async ({ page }) => {
        await expect(page).toHaveURL(/practicesoftwaretesting/);
        
    });

    test('Verify product count on first page', async({page})=>{
        const count = await homePage.getProductCount();
        console.log(count);
        expect(count).toEqual(9)
    })

    test('Verify all product names', async({page})=>{
        const productName = await homePage.getProductName()
        console.log(productName);
        let len = productName?.length;
        expect(len).toBeGreaterThan(0);
        expect(productName?.every(name => name.trim().length > 0 )).toBeTruthy()
    })    
    
});
