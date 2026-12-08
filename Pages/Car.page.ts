import { Page, Locator, expect } from "@playwright/test";
import { TestUtil } from "../Utils/TestUtil.page";
import { threadId } from "node:worker_threads";
import { escape } from "node:querystring";

export class Car {

    readonly page: Page;

    readonly carDrop: Locator;
    readonly carInsuranceOptions: Locator;
    readonly CarList: Locator;
    readonly Garage: Locator;
    readonly CarInsurance: Locator;

    ///National
    readonly Regnum: Locator;
    readonly GetQuotes: Locator;
    readonly Errormsg: Locator;
    readonly back: Locator;
    readonly carInfotext: Locator;
    readonly QuoteWithoutCar: Locator;
    readonly CSR: Locator;
    readonly CashlessGarage: Locator;
    readonly Pune: Locator;
    readonly placeholderSearch: Locator;
    readonly GarageListNational: Locator;
    readonly GarageText: Locator;
    readonly Addons: Locator;
    readonly Customercare: Locator;
    readonly CustomercareNumber: Locator;



    constructor(page: Page) {
        this.page = page;

        this.carDrop = page.locator("//button[@aria-label='Car submenu']");
        this.carInsuranceOptions = this.page.locator(
            "xpath=//a[@href='/car-insurance/car-insurance-companies/']/following-sibling::button/following-sibling::ul//a/span"
        );
        this.CarList = this.page.locator(
            "xpath=//a[@href='/car-insurance/car-insurance-companies/']/parent::li/following-sibling::li/a/span"
        )
        this.Garage = this.page.locator(
            "xpath=//a[@href='/car-insurance/cashless-car-garages/']/following-sibling::button/following-sibling::ul//a/span"
        )
        this.CarInsurance = this.page.locator(
            "xpath=//a[@href='/car-insurance/car-insurance-companies/']"
        )
        this.Regnum = this.page.locator("//input[@id='regNumber']");
        this.GetQuotes = this.page.locator("//a[normalize-space()='Get Quotes']")
        this.Errormsg = this.page.locator("//p[text()='Enter valid registration number']");
        this.back = this.page.locator("//span[text()='Back']");
        this.carInfotext = this.page.locator("//h3[text()='Car registration information']")
        this.QuoteWithoutCar = this.page.locator("//a[@href='https://app.turtlemintinsurance.com/v2/car-insurance/car-profile/car-registration-info']");
        this.CSR = this.page.locator("#claim-settlement-ratio p");
        this.CashlessGarage = this.page.locator("//a[@title='National Car Insurance Cashless Garages']");
        this.Pune = this.page.locator("//a[@href='https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages/pune/']");
        this.GarageListNational = this.page.locator("//a[@href='https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages']");
        this.GarageText = this.page.locator("//h1[text()='National Cashless Garages List']");
        this.placeholderSearch = this.page.locator('//input[@placeholder="Search your city"]');
        this.Addons = this.page.locator("//div[@id='tmAccordion-add-ons']//h3");
        this.Customercare = this.page.locator("//h2[text()='National Customer Care']");
        this.CustomercareNumber = this.page.locator("//div[contains(@class,'contact-card-list')]//p");



    }

    async CarPage() {
        await TestUtil.click(this.carDrop, 'car dropdown clicked');
        const option = await this.carInsuranceOptions.allTextContents();
        console.log('Total insurnace: ', option.length);
        console.log('Options:', option);
        await expect(option.length).toBe(10);
        const list = await this.CarList.allTextContents();
        console.log("List under car dropdown: ", list.length);
        console.log('Lists:', list)
        await expect(list.length).toBe(8)

        const garage = await this.Garage.allTextContents();
        console.log("List under cashless garage: ", garage.length);
        console.log('Lists:', garage)
        await expect(garage.length).toBe(9)

        await TestUtil.click(this.carDrop, 'car dropdown clicked')
        await this.CarInsurance.hover();
        await this.carInsuranceOptions.filter({ hasText: 'National Car Insurance' }).click();
        console.log('National insurnace Clicked');

        await TestUtil.fill(this.Regnum.nth(0), 'MH-01-KJ-1927', 'Invalid number entered');
        await TestUtil.click(this.GetQuotes, 'get Quotes clicked');
        await expect(this.Errormsg).toHaveText('Enter valid registration number');
        await TestUtil.fill(this.Regnum.nth(0), 'MH12UA7577', 'Entred valid Registration number');
        await TestUtil.click(this.GetQuotes, 'Get Quotes Clikced');
        await expect(this.carInfotext).toBeVisible();
        await TestUtil.click(this.back, 'Back clicked');
        await expect(this.QuoteWithoutCar.nth(0)).toBeVisible();
        await expect(this.CSR.nth(0)).toHaveText('86%');
        console.log("National CSR : ", await this.CSR.nth(0).allTextContents());
        await expect(this.CSR.nth(2)).toHaveText('94.67%');
        console.log("Industry Average CSR: ", await this.CSR.nth(2).allTextContents());

        //cashless Garage
        await TestUtil.click(this.CashlessGarage, 'Cashless garage Clicked')
        await expect(this.GarageListNational).toBeVisible();
        await expect(this.placeholderSearch).toBeVisible();
        await TestUtil.click(this.GarageListNational, 'Check cashless garages list clicekd');
        await this.page.waitForTimeout(2000);
        await expect(this.GarageText).toHaveText('National Cashless Garages List');
        await this.page.goBack();
        await this.page.waitForTimeout(2000);
        await TestUtil.click(this.Pune.nth(1), "Pune Clicked in cashless garage");
        await this.page.waitForTimeout(2000);
        await this.page.goBack();
        

        //addons
        await this.page.waitForTimeout(2000);
        const add = await this.Addons.allTextContents();
        console.log(" Add-Ons: ", add);
        await expect(add.length).toBe(5);

        ///Customer Care
        await this.Customercare.scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(2000);
        await expect(this.CustomercareNumber.nth(1)).toHaveText('1800 3450 330');
        console.log("Customer Care Number: ", await this.CustomercareNumber.nth(1).allTextContents());
        await expect(this.CustomercareNumber.nth(3)).toHaveText('customer.support@nic.co.in');
        console.log("Email ID: ", await this.CustomercareNumber.nth(3).allTextContents());



    }

}