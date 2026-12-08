import { Page, Locator } from "playwright";
import { BasePage } from "./BasePage";
import { expect } from "playwright/test";

export interface ApiProduct {
    id: string;
    name: string;
    price: number;

}

export class HomePage extends BasePage {

    readonly linkLogo: Locator;
    readonly linkHome: Locator;
    readonly linkCategories: Locator;
    readonly linkSignIn: Locator;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly sortDropdown: Locator;
    readonly prodCardCount: Locator;
    readonly productName: Locator;
    readonly productPrice: Locator;
    readonly noProductSearch: Locator;
    readonly productImage: Locator;
    readonly searchText: Locator;
    

    constructor(page: Page) {
        super(page);
        this.linkLogo = page.getByTitle("Practice Software Testing - Toolshop");
        this.linkHome = page.getByRole("link", { name: "Home" });
        this.linkCategories = page.getByRole("link", { name: "Categories" });
        this.linkSignIn = page.getByRole("link", { name: "Sign in" });
        this.searchInput = page.getByTestId('search-query');
        this.searchButton = page.getByRole("button", { name: "Search" });
        this.sortDropdown = page.getByRole("combobox");
        this.prodCardCount = page.locator('a.card');
        this.productName = page.locator('[data-test="product-name"]');
        this.productPrice = page.locator('[data-test="product-price"]');
        this.noProductSearch = page.locator('[data-test="no-results"]');
        this.productImage = page.locator('img.card-img-top');
        this.searchText = page.locator('[data-test="search-caption"]');
        
    }

    async navigateToHomePage() {
        await this.navigateTo('/');
    }

    async searchProducts(prodName: string) {
        await this.fillText(this.searchInput, prodName);
        await this.clickElement(this.searchButton);
        await expect(this.searchText).toHaveText(`Searched for: ${prodName}`)
        await expect(this.productName.first()).toBeVisible();
        console.log("Search confirmation:", await this.searchText.innerText());
    }

    async selectSortOption(value: string) {
        await this.selectOption(this.sortDropdown, value);
        //await this.page.waitForLoadState("networkidle");
        const broken = await this.productImage.evaluateAll(imgs =>
            imgs
                .map(el => el as HTMLImageElement)
                .filter(i => !(i.complete && i.naturalWidth > 0))
                .map(i => i.currentSrc || i.src)
        );
        expect(broken, `Broken images: ${broken.join(', ')}`).toEqual([]);

        await expect(this.productPrice.first()).toBeVisible();
        await expect.poll(async () =>
            this.productImage.evaluateAll(imgs =>
                imgs.every(img => {
                    const i = img as HTMLImageElement;
                    return i.complete && i.naturalWidth > 0;
                })
            ),
            { message: 'some product images are broken or still loading', timeout: 20_000 }
        ).toBe(true);

    }

    async getDropdownText():Promise<string>{
        return await this.sortDropdown.inputValue();
    }

    async getProductCount(): Promise<number | null> {
        await this.prodCardCount.first().waitFor({ state: 'visible' });

        return this.prodCardCount.count();
    }

    async getProductName(): Promise<string[]> {
        await expect(this.prodCardCount.first()).toBeVisible();
        await this.productName.first().waitFor({ state: "visible" });
        return await this.productName.allInnerTexts();
    }

    async isProductDisplayed(productname: string): Promise<boolean> {
        await this.productName.first().waitFor({ state: "visible" });
        const productNames = await this.productName.allInnerTexts()
        return productNames.map(name => name.trim()).includes(productname)
    }

    async getProductNamesDisplayed(): Promise<string[]> {
        await expect(this.productName.first()).toBeVisible();
        const productName = await this.productName.allInnerTexts()
        return productName
    }

    async getProductPrices(): Promise<string[]> {
        await this.page.waitForLoadState("networkidle");
        await expect(this.productName.first()).toBeVisible();
        await expect(this.productPrice.first()).toBeVisible();
        await expect(this.productImage.last()).toBeVisible();
        return await this.productPrice.allInnerTexts();
    }

    async productNotFound(): Promise<string> {
        return await this.noProductSearch.innerText()
    }

    async waitForProductAPI(): Promise<ApiProduct[]> {
        const response = await this.page.waitForResponse(res => {
            const url = new URL(res.url());
            return (
                url.hostname === 'api.practicesoftwaretesting.com' &&
                url.pathname === '/products' &&
                ['GET', 'QUERY'].includes(res.request().method()) &&
                res.ok()
            );
        });
        const body = await response.json();
        return body.data as ApiProduct[];
    }

}