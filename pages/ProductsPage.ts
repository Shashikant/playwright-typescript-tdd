import { Page, Locator, expect } from "playwright/test";
import { BasePage } from "./BasePage";
import { HomePage } from "./HomePage";

export class ProductPage extends BasePage {

    
    readonly locproductName: Locator;
    readonly locAddToCart: Locator;
    readonly locPrice: Locator;

    constructor(page:Page){
        super(page);
       
        this.locproductName = page.locator('[data-test="product-name"]');
        this.locAddToCart = page.getByRole('button',{name:"Add to cart"});
        this.locPrice = page.getByLabel('unit-price');
    }

    async clickProduct(title:string){
        await this.page.getByRole("img",{name:title, exact:true}).click();
    }

    async getProductName():Promise<string>{
        const productName =  await this.locproductName.innerText()
        return productName;
    }

    async verifyAddToCartVisible():Promise<void>{
        
        await expect(this.locAddToCart).toBeVisible();

    }

    async isPriceDisplayed():Promise<void>{
        await expect(this.locPrice).toBeVisible()
    }

}   