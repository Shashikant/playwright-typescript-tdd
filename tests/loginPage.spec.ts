import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';


test.describe("Login Page", () => {
    let loginPage: LoginPage;
    let homePage: HomePage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        loginPage = new LoginPage(page)
        await homePage.navigateToHomePage();
    });

    test('Verify login page is displayed', async ({ page }) => {
        await loginPage.clickSignInLink();
        await loginPage.verifyLoginPageDisplayed();
    })

    test('Verify email and password fields are visible', async ({ page }) => {
        await loginPage.clickSignInLink();
        await loginPage.verifyEmailAddressFieldVisible();
        await loginPage.verifyPasswordFieldVisible();
    })

    test ('Verify login button is enabled', async({page})=>{
        await loginPage.clickSignInLink();
        await loginPage.verifyLoginPageDisplayed();
        await loginPage.verifyLoginButtonEnabled();
    })

    test('Verify required validation messages', async({page})=>{
        await loginPage.clickSignInLink();
        await loginPage.login("","");
        const emptyEailIdMessage = await loginPage.getEmailIdMessage();
        expect(emptyEailIdMessage).toBe("Email is required");

        const emptyPasswordMessage = await loginPage.getPasswordMessage();
        expect(emptyPasswordMessage).toBe("Password is required");
    });

    test('Verify invalid email id format', async({page})=>{
        await loginPage.clickSignInLink();
        await loginPage.login("abcd.gg","abcdfeg");
        const emailIdMessage = await loginPage.getEmailIdMessage();
        expect(emailIdMessage).toBe('Email format is invalid');
    });

    test('Verify when password field is blank', async({page})=>{
        await loginPage.clickSignInLink();
        await loginPage.enterEmailId("customer@practicesoftwaretesting.com");
        await loginPage.enterPassword("");
        await loginPage.clickLoginButton();
        const blankPasswordMessage = await loginPage.getPasswordMessage();
        expect(blankPasswordMessage).toBe('Password is required');

    });

    test('Verify invalid credentials', async({page})=>{
        await loginPage.clickSignInLink();
        await loginPage.login("abcd.gg@test.com", "asdfeg");
        const message = await loginPage.getInvalidCredentialsMessage();
        expect(message).toBe('Invalid email or password');
    });

    test('Verify password field masks entered characters', async({page})=>{
        await loginPage.clickSignInLink();
        await loginPage.verifyPasswordFieldVisible();
        await loginPage.enterPassword("Just@1234");
        await loginPage.verifyPasswordFieldType();
    });

    test('Verify valid login credentials', async({page})=>{
        await loginPage.clickSignInLink();
        await loginPage.login("customer@practicesoftwaretesting.com", "welcome01");
        const accountHeader = await loginPage.getAccountHeaderTitle();
        expect(accountHeader).toBe('My account');
    })






})
