import { Page, Locator } from '@playwright/test';

export class BasePage {

    protected readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    //Navigate to URL
    async navigateTo(url: string) {
        await this.page.goto(url);
    }

    //Click element
    async clickElement(locator: Locator) {
        await locator.click();
    }

    //Enter text
    async fillText(locator: Locator, value: string) {
        await locator.fill(value);
    }

    //Get inner text
    async getInnerText(locator: Locator): Promise<string | null> {
        return await locator.innerText();
    }

    //Check enabled state
    async isEnabled(locator:Locator):Promise<boolean>{
        return await locator.isEnabled();
    }

    //Select option from dropdown
    async selectOption(locator:Locator, value:string){
        await locator.selectOption(value);
    }

    //Element Visible
    async isVisible(locator: Locator): Promise<boolean> {
        return await locator.isVisible()
    }



} 