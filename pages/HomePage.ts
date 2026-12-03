import { Page,Locator } from "playwright";
import { BasePage } from "./BasePage";
import { expect } from "playwright/test";
import { StatementSync } from "node:sqlite";

export class HomePage extends BasePage{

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

    constructor (page:Page){
        super(page);
        this.linkLogo = page.getByTitle("Practice Software Testing - Toolshop");
        this.linkHome = page.getByRole("link", {name:"Home"});
        this.linkCategories = page.getByRole("link",{name:"Categories"});
        this.linkSignIn = page.getByRole("link",{name:"Sign in"});
        this.searchInput = page.getByTestId('search-query');
        this.searchButton = page.getByRole("button", {name:"Search"});
        this.sortDropdown = page.getByRole("combobox");
        this.prodCardCount = page.locator('a.card');
        this.productName = page.locator('[data-test="product-name"]');
        this.productPrice = page.locator('[data-test="product-price"]');
        this.noProductSearch = page.locator('[data-test="no-results"]');
        this.productImage = page.locator('img.card-img-top');

    }

    async navigateToHomePage(){
        await this.navigateTo('/');
    }

    async searchProducts(productName:string) {
        await this.fillText(this.searchInput, productName);
        await this.clickElement(this.searchButton);
    }

    async selectSortOption(value:string){
        await this.selectOption(this.sortDropdown,value);
        await this.productName.first().waitFor({state:"visible"});
        await this.productPrice.first().waitFor({state:"visible"});
        await this.productImage.last().waitFor({state:"visible"});
        await expect(this.productName.first()).toBeVisible();
        await expect(this.productImage.last()).toBeVisible();
        await expect(this.productPrice.last()).toBeVisible();
    }

    async getProductCount():Promise<number|null>{
        await this.prodCardCount.first().waitFor({ state: 'visible' });
        return this.prodCardCount.count();
    }

    async getProductName():Promise<string[]>{
       // await this.prodCardCount.first().waitFor({ state: 'visible' });
       await this.productName.first().waitFor({state:"visible"});
        return await this.productName.allInnerTexts();
    }

    async isProductDisplayed(productname:string):Promise<boolean>{
        await this.productName.first().waitFor({state:"visible"});
        const productNames = await this.productName.allInnerTexts()
        return productNames.map(name=>name.trim()).includes(productname)
    }

    async getProductPrices():Promise<string[]>{
        await this.productName.first().waitFor({state:"visible"});
        await this.productPrice.first().waitFor({state:"visible"});
        await this.productImage.first().waitFor({state:"visible"}); 
        // await this.page.waitForLoadState("networkidle");
        await expect(this.productName.first()).toBeVisible();
        await expect(this.productPrice.first()).toBeVisible();
        await expect(this.productImage.last()).toBeVisible();
        return await this.productPrice.allInnerTexts();
    }

    async productNotFound():Promise<string>{
        return await this.noProductSearch.innerText()
    }
}