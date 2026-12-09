import {test, expect, Page} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { RegistrationPage } from '../pages/RegistrationPage';
import { log } from 'node:console';

test.describe('Registration Page', ()=>{

    let homePage: HomePage;
    let loginPage: LoginPage;
    let registrationPage: RegistrationPage;

    test.beforeEach(async({page})=>{
        homePage = new HomePage(page);
        loginPage = new LoginPage(page);
        registrationPage = new RegistrationPage(page);
        await homePage.navigateToHomePage();
    });

    test('Verify registration page is displayed', async({page})=>{
        await loginPage.clickSignInLink();
        await loginPage.clickRegisterationLink();
        await registrationPage.verifyRegistrationPageDisplayed();
    });

    test('Verify if all mandatory fields are visible', async({page})=>{
        await loginPage.clickSignInLink();
        await loginPage.clickRegisterationLink();
        await expect(registrationPage.firstNameInput).toBeVisible();
        await expect(registrationPage.lastNameInput).toBeVisible();
        await expect(registrationPage.dateOfBirthInput).toBeVisible();
        await expect(registrationPage.countrySelect).toBeVisible();
        await expect(registrationPage.postalCodeInput).toBeVisible();
        await expect(registrationPage.houseNumberInput).toBeVisible();
        await expect(registrationPage.streetInput).toBeVisible();
        await expect(registrationPage.cityInput).toBeVisible();
        await expect(registrationPage.stateInput).toBeVisible();
        await expect(registrationPage.phoneInput).toBeVisible();
        await expect(registrationPage.emailAddressInput).toBeVisible();
        await expect(registrationPage.passwordInput).toBeVisible();

    });

    test('Verify required-field messages when submitting an empty form', async({page})=>{
        await loginPage.clickSignInLink();
        await loginPage.clickRegisterationLink();
        await registrationPage.clickRegisterButton();
        await registrationPage.verifyMandatoryFieldMessage();
    })

    test('Verify invalid email format message', async({page})=>{
        await loginPage.clickSignInLink();
        await loginPage.clickRegisterationLink();
        await registrationPage.enterEmailId("abcde.sg@");
        await registrationPage.clickRegisterButton();
        const invalidEmailMessage = await registrationPage.verifyInvalidEmailFormat()
        expect(invalidEmailMessage).toBe('Email format is invalid')
    })
})

