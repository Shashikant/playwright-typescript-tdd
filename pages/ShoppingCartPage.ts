import { expect, Locator, Page } from "playwright/test";
import { BasePage } from "./BasePage";

export class ShoppingCartPage extends BasePage{

    readonly locProductName: Locator;
    readonly locProductQuantity: Locator;
    readonly locProductPrice: Locator;
    readonly locShopingCart: Locator;
    readonly locCheckOutButton: Locator;
    readonly locCartTotal: Locator;
    readonly locRemoveButton: Locator;
    readonly locCartEmptyMessage: Locator;

    constructor(page:Page){
        super(page);

        this.locProductName = page.getByTestId("product-title");
        this.locProductQuantity = page.locator('input[type="number"]');
        this.locProductPrice = page.getByTestId("product-price");
        this.locShopingCart = page.getByTestId("nav-cart");
        this.locCheckOutButton = page.getByTestId("proceed-1");
        this.locCartTotal = page.getByTestId("cart-total");
        this.locRemoveButton = page.locator("//a[@class='btn btn-danger']");
        this.locCartEmptyMessage = page.getByText('The cart is empty. Nothing to display.')


    }

    async clickShopingCart(){
        await expect(this.locShopingCart).toBeVisible();
        await this.locShopingCart.click()
    }

    async getProductName():Promise<string>{
        const value = await this.locProductName.innerText()
        return value.trim();
    }

    async getQuantity():Promise<number>{
        const quantity = await this.locProductQuantity.inputValue()
        return parseInt(quantity);
    }

    async getPrice():Promise<number>{
        await expect(this.locProductPrice).toBeVisible();
        const price = await this.locProductPrice.innerText();
        console.log(price);
        return Number(price.replace(/[^0-9.-]+/g, ""));        
    }

    async getTotalPrice():Promise<number>{
        const totalPrice = await this.locCartTotal.innerText();
        return Number(totalPrice.replace(/[^0-9.-]+/g,""));
    }

    async verifyCheckoutButton(){
        expect(this.locCheckOutButton).toBeVisible();
    }

    async updateQuantity(value:string):Promise<void>{
        await this.locProductQuantity.fill(value);
    }

    async removeProduct(){
        await this.locRemoveButton.click();
    }

    async checkCartIsEmpty():Promise<string|null>{
        const visible = await this.locCartEmptyMessage.textContent();
        return visible;
    }
}