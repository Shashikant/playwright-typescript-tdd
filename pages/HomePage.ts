import { Page,Locator } from "playwright";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage{

    readonly linkLogo: Locator;
    readonly linkHome: Locator;
    readonly linkCategories: Locator;
    readonly linkSignIn: Locator;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly sortDropdown: Locator;
    readonly prodCardCount: Locator;
    readonly productName: Locator

    constructor (page:Page){
        super(page);
        this.linkLogo = page.getByTitle("Practice Software Testing - Toolshop");
        this.linkHome = page.getByRole("link", {name:"Home"});
        this.linkCategories = page.getByRole("link",{name:"Categories"});
        this.linkSignIn = page.getByRole("link",{name:"Sign in"});
        this.searchInput = page.getByTestId('search-query');
        this.searchButton = page.getByRole("button", {name:"Search"});
        this.sortDropdown = page.getByRole("checkbox");
        this.prodCardCount = page.locator('a.card');
        this.productName = page.locator('[data-test="product-name"]');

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
    }

    async getProductCount():Promise<number|null>{
        await this.prodCardCount.first().waitFor({ state: 'visible' });
        return this.prodCardCount.count();
    }

    async getProductName():Promise<string[]|null>{
       // await this.prodCardCount.first().waitFor({ state: 'visible' });
       await this.productName.first().waitFor({state:"visible"});
        return await this.productName.allInnerTexts();
    }

}