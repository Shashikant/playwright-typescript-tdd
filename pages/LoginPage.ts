import { Page, expect, Locator } from '@playwright/test';
import { BasePage } from './BasePage';


export class LoginPage extends BasePage {

    readonly locSignIn: Locator;
    readonly locEmailAddress: Locator;
    readonly locPassword: Locator;
    readonly locLoginButton: Locator;
    readonly locHeadingLogin: Locator;
    readonly locPasswordMessage: Locator;
    readonly locEmailFieldMessage: Locator;
    readonly locInvalidCredentialsMessage: Locator;
    readonly locAccountHeader: Locator;
    readonly locRegistrationLink: Locator;

    constructor(page: Page) {
        super(page);
        this.locSignIn = page.getByRole('link', { name: 'Sign in' });
        this.locEmailAddress = page.getByRole('textbox', { name: 'Email address *' });
        this.locPassword = page.getByLabel('Password *');
        this.locLoginButton = page.getByRole('button', { name: 'Login' });
        this.locHeadingLogin = page.getByRole('heading', { name: 'Login' });
        this.locPasswordMessage = page.getByTestId('password-error');
        this.locEmailFieldMessage = page.getByTestId('email-error');
        this.locInvalidCredentialsMessage = page.getByTestId('login-error');
        this.locAccountHeader = page.getByTestId('page-title');
        this.locRegistrationLink = page.getByRole('link', {name:'Register your account'});
    }

    async clickSignInLink():Promise<void> {
        await this.clickElement(this.locSignIn);
        await expect(this.page).toHaveURL(/\/auth\/login/);
    }

    async clickLoginButton() {
        await this.clickElement(this.locLoginButton);
    }

    async login(emailId: string, password: string): Promise<void> {
        await expect(this.page).toHaveURL(/\/auth\/login/);
        await expect(this.locHeadingLogin).toBeVisible();

        await this.enterEmailId(emailId);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }


    async verifyLoginPageDisplayed(): Promise<void> {
        await expect(this.page).toHaveURL(/\/auth\/login/);
        await expect(this.locHeadingLogin).toBeVisible();
    }

    async verifyEmailAddressFieldVisible(): Promise<void> {
        await expect(this.locEmailAddress).toBeVisible();
    }

    async verifyPasswordFieldVisible(): Promise<void> {
        await expect(this.locPassword).toBeVisible();
    }

    async verifyLoginButtonEnabled(): Promise<void> {
        await expect(this.page).toHaveURL(/\/auth\/login/);
        await expect(this.locHeadingLogin).toBeVisible();
        await expect(this.locLoginButton).toBeEnabled();
    }

    async enterEmailId(emailId: string) {
        await this.fillText(this.locEmailAddress, emailId);
    }

    async enterPassword(password: string) {
        await this.fillText(this.locPassword, password);
    }

    async getEmailIdMessage(): Promise<string> {
        await expect(this.locEmailFieldMessage).toBeVisible();
        return await this.locEmailFieldMessage.innerText();
    }

    async getPasswordMessage(): Promise<string> {
        await expect(this.locPasswordMessage).toBeVisible();
        return await this.locPasswordMessage.innerText();
        
    }

    async getInvalidCredentialsMessage(): Promise<string> {
        await expect(this.locInvalidCredentialsMessage).toBeVisible();
        return await this.locInvalidCredentialsMessage.innerText();
    }

    async verifyPasswordFieldType(): Promise<void> {
        await expect(this.locPassword).toHaveAttribute('type', 'password');
    }

    async getAccountHeaderTitle():Promise<string>{
        await expect(this.page).toHaveURL(/\/account/);
        await expect(this.locAccountHeader).toBeVisible();
        return await this.locAccountHeader.innerText();
    }

    async clickRegisterationLink(): Promise<void>{
        await this.clickElement(this.locRegistrationLink)
    }



}