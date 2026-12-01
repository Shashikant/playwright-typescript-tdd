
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
        expect(productName?.every(name => name.trim().length > 0 )).toBeTruthy()
    })    

    test('Verify no duplicate product names', async({page})=>{
        const productName = await homePage.getProductName()
        const uniqueProductNames = new Set(productName);
        expect(productName?.length).toEqual(uniqueProductNames?.size)
    })

    test('Verify if the product is displayed', async({page})=>{
        const productName = await homePage.isProductDisplayed("Hammer");
        expect(productName).toBe(true);
    })

    test('Verify products are sorted by price (Low to High)', async({page})=>{
        await homePage.selectSortOption('Price (Low - High)')
        await page.waitForTimeout(10000)
        const productPrice = await homePage.getProductPrice()
        
        const priceInNumeric = productPrice.map(price => Number(price.replace("$","")))
        console.log(priceInNumeric); 

        let isAscending = true;

        for(let i=0; i<priceInNumeric.length-1; i++)
        {
            expect(priceInNumeric[i]).toBeLessThanOrEqual(priceInNumeric[i+1]);

        }
       

    })
    
});
