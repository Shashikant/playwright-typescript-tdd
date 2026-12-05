import { Page, Locator, expect } from "playwright/test";
import { BasePage } from "./BasePage";
import { HomePage } from "./HomePage";

export class ProductPage extends BasePage {

    
    readonly locproductName: Locator;
    readonly locAddToCart: Locator;
    readonly locPrice: Locator;
    readonly locIncreaseQuantity: Locator;

    constructor(page:Page){
        super(page);
       
        this.locproductName = page.locator('[data-test="product-name"]');
        this.locAddToCart = page.getByRole('button',{name:"Add to cart"});
        this.locPrice = page.getByLabel('unit-price');
        this.locIncreaseQuantity = page.getByTestId("increase-quantity");
    }

    async clickProduct(title:string){
        await this.page.getByRole("img",{name:title, exact:true}).click();
    }

    async clickAddToCart(){
        await expect(this.locAddToCart).toBeVisible();
        await this.locAddToCart.click();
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

    async increaseQuantity(value:number){
        await this.locIncreaseQuantity.click({clickCount:value})
    }

    
}   