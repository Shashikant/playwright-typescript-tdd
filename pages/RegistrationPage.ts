import { Page, test, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class RegistrationPage extends BasePage {

    readonly registrationHeader: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly dateOfBirthInput: Locator;
    readonly countrySelect: Locator;
    readonly postalCodeInput: Locator;
    readonly houseNumberInput: Locator;
    readonly streetInput: Locator;
    readonly cityInput: Locator;
    readonly stateInput: Locator;
    readonly phoneInput: Locator;
    readonly emailAddressInput: Locator;
    readonly passwordInput: Locator;
    readonly button: Locator;
    readonly registerButton: Locator;
    readonly firstNameAlert: Locator;
    readonly lastNameAlert: Locator;
    readonly dateOfBirthAlert: Locator;
    readonly countryAlert: Locator;
    readonly postalCodeAlert: Locator;
    readonly houseNumberAlert: Locator;
    readonly streetAlert: Locator;
    readonly stateAlert: Locator;
    readonly cityAlert: Locator;
    readonly phoneAlert: Locator;
    readonly emailIdAlert: Locator;
    readonly passwordAlert: Locator;

    constructor(page: Page) {
        super(page);
        this.registrationHeader = page.getByRole('heading');
        this.firstNameInput = page.getByRole('textbox', { name: 'First name' });
        this.lastNameInput = page.getByRole('textbox', { name: 'Last name' });
        this.dateOfBirthInput = page.getByRole('textbox', { name: 'Date of Birth *' });
        this.countrySelect = page.getByRole('combobox', { name: 'Country' });
        this.postalCodeInput = page.getByRole('textbox', { name: 'Postal code' });
        this.houseNumberInput = page.getByRole('textbox', { name: 'House number' });
        this.streetInput = page.getByRole('textbox', { name: 'Street' });
        this.cityInput = page.getByRole('textbox', { name: 'City' });
        this.stateInput = page.getByRole('textbox', { name: 'State' });
        this.phoneInput = page.getByRole('textbox', { name: 'Phone' });
        this.emailAddressInput = page.getByRole('textbox', { name: 'Email address' });
        this.passwordInput = page.getByLabel('Password');
        this.button = page.locator('button.btn.btn-outline-secondary');
        this.registerButton = page.getByRole('button', { name: 'Register' });
        this.firstNameAlert = page.getByTestId('first-name-error');
        this.lastNameAlert = page.getByTestId('last-name-error');
        this.dateOfBirthAlert = page.getByTestId('dob-error');
        this.countryAlert = page.getByTestId('country-error');
        this.postalCodeAlert = page.getByTestId('postal_code-error');
        this.houseNumberAlert = page.getByTestId('house_number-error');
        this.streetAlert = page.getByTestId('street-error');
        this.cityAlert = page.getByTestId('street-error');
        this.stateAlert = page.getByTestId('state-error');
        this.phoneAlert = page.getByTestId('phone-error');
        this.emailIdAlert = page.getByTestId('email-error');
        this.passwordAlert = page.getByTestId('password-error');


    }

    async verifyRegistrationPageDisplayed(): Promise<void> {
        await expect(this.page).toHaveURL(/\/auth\/register/)
        await expect(this.registrationHeader).toBeVisible();
    }

    async clickRegisterButton(): Promise<void>{
        await this.clickElement(this.registerButton);
    }

    async verifyMandatoryFieldMessage(): Promise<void>{
        await expect(this.firstNameAlert).toBeVisible();
        await expect(this.lastNameAlert).toBeVisible();
        await expect(this.dateOfBirthAlert).toBeVisible();
        await expect(this.countryAlert).toBeVisible();
        await expect(this.postalCodeAlert).toBeVisible();
        await expect(this.houseNumberAlert).toBeVisible();
        await expect(this.streetAlert).toBeVisible();
        await expect(this.cityAlert).toBeVisible();
        await expect(this.stateAlert).toBeVisible();
        await expect(this.phoneAlert).toBeVisible();
        await expect(this.emailIdAlert).toBeVisible();
        await expect(this.passwordAlert).toBeVisible();
    }

    async enterEmailId(value:string):Promise<void>{
        await this.fillText(this.emailAddressInput,value)
    }
    
    async verifyInvalidEmailFormat(): Promise<string>{
        return await this.emailIdAlert.innerText();
    }


} 