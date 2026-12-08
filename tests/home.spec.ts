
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

    test('Verify product count on first page', async ({ page }) => {
        const count = await homePage.getProductCount();
        console.log(count);
        expect(count).toEqual(9)
    })

    test('Verify all product names', async ({ page }) => {
        const productName = await homePage.getProductName()
        console.log(productName);
        expect(productName?.every(name => name.trim().length > 0)).toBeTruthy()
    })

    test('Verify no duplicate product names', async ({ page }) => {
        const productName = await homePage.getProductName()
        const uniqueProductNames = new Set(productName);
        expect(productName?.length).toEqual(uniqueProductNames?.size)
    })

    test('Verify if the exact product is displayed', async ({ page }) => {
        await homePage.searchProducts("Combination Pliers")
        const productNames = await homePage.getProductName();
        console.log(productNames);
        let isMatch = false;
        let product = "";

        for (let i = 0; i < productNames.length; i++) {
            if (productNames[i] === "Combination Pliers") {
                isMatch = true;
                product = productNames[i];
                break;
            }

        }
        expect(isMatch).toBe(true);
        console.log("Exact match found - ", product);
    })

    test('Verify partial product search', async ({ page }) => {
        await homePage.searchProducts("screw")
        await expect(homePage.productName.first())
            .toHaveText("Phillips Screwdriver");
        const productNames = await homePage.getProductName();


        expect(productNames.length).toBeGreaterThan(0);

        const partialText = productNames.every(name => name.trim().toLowerCase().includes('screw'));
        console.log("All products contain screw:", productNames);
        expect(partialText).toBe(true);

    });

    test('Verify products are sorted by price (Low to High)', { tag: '@smoke' }, async ({ page }) => {
        await homePage.selectSortOption('Price (Low - High)')
        const selectedValue = await homePage.getDropdownText();
        console.log(selectedValue);
        expect(selectedValue).toBe('price,asc');
        console.log(await homePage.sortDropdown.inputValue());
        const productPrice = await homePage.getProductPrices()

        const priceInNumeric = productPrice.map(price => Number(price.replace("$", "")))
        console.log(priceInNumeric);

        //let isAscending = true;
        expect(priceInNumeric.length).toBeGreaterThan(0);

        for (let i = 0; i < priceInNumeric.length - 1; i++) {
            expect(priceInNumeric[i]).toBeLessThanOrEqual(priceInNumeric[i + 1]);

        }

    })

    test('Verify products are sorted by price (High to Low)', async ({ page }) => {
        await homePage.selectSortOption('Price (High - Low)')
        const selectedValue = await homePage.getDropdownText();
        console.log(selectedValue);
        expect(selectedValue).toBe('price,desc');
        console.log(await homePage.sortDropdown.inputValue());
        const productPrice = await homePage.getProductPrices()
        const priceInNumeric = productPrice.map(price => Number(price.replace("$", "")))
        console.log(priceInNumeric);

        expect(priceInNumeric.length).toBeGreaterThan(0);

        for (let i = 0; i < priceInNumeric.length - 1; i++) {
            expect(priceInNumeric[i]).toBeGreaterThanOrEqual(priceInNumeric[i + 1]);

        }

    })

    test('Verify search functionality with an existing product', async ({ page }) => {
        await homePage.searchProducts("Hammer");
        const productNames = await homePage.getProductName()
        expect(productNames.length).toBeGreaterThan(0);
        expect(productNames).toContain("Hammer");
    })

    test('Verify search with a non-existing product', async ({ page }) => {
        await homePage.searchProducts("Phone");
        const notProductFound = await homePage.productNotFound();
        expect(notProductFound).toBe('There are no products found.')
    })

});
