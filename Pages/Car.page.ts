import { Page, Locator, expect } from "@playwright/test";
import { TestUtil } from "../Utils/TestUtil.page";
import { threadId } from "node:worker_threads";
import { escape } from "node:querystring";

export class Car {

    readonly page: Page;
    readonly isMobileView: boolean;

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

    readonly menu: Locator;



    constructor(page: Page) {
        this.page = page;
        this.isMobileView = (page.viewportSize()?.width ?? 1280) <= 768;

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
        this.menu = page.locator("//div[contains(@class,'tm-hamburger')]//div[contains(@class,'bg-bars')]");



    }

    async CarPage() {
        if (this.isMobileView) {
            await TestUtil.click(this.menu, 'Hamburger clicked');

            if ((await this.carDrop.getAttribute('aria-expanded')) !== 'true') {
                await TestUtil.click(this.carDrop, 'car dropdown opened');
            }
        } else {
            await TestUtil.click(this.carDrop, 'car dropdown opened');
        }

        const option = await this.carInsuranceOptions.allTextContents();
        console.log('Total insurnace: ', option.length);
        console.log('Options:', option);
        await expect(option.length).toBe(10);

        const list = await this.CarList.allTextContents();
        console.log('List under car dropdown: ', list.length);
        console.log('Lists:', list);
        await expect(list.length).toBe(8);

        const garage = await this.Garage.allTextContents();
        console.log('List under cashless garage: ', garage.length);
        console.log('Lists:', garage);
        await expect(garage.length).toBe(9);

        if (this.isMobileView) {
            if ((await this.carDrop.getAttribute('aria-expanded')) !== 'true') {
                await TestUtil.click(this.carDrop, 'car dropdown opened');
            }
            const mobileNational = this.page.getByRole('link', { name: 'National Car Insurance', exact: true });
            if (!(await mobileNational.isVisible().catch(() => false))) {
                const companiesSubmenu = this.page.getByRole('button', { name: 'Car Insurance Companies submenu', exact: true });
                if (await companiesSubmenu.count()) {
                    await TestUtil.click(companiesSubmenu, 'Car Insurance Companies submenu opened');
                }
            }
            await mobileNational.waitFor({ state: 'visible', timeout: 10000 });
            await TestUtil.click(mobileNational, 'National insurance clicked');
        } else {
            await this.CarInsurance.hover();
            const national = this.carInsuranceOptions.filter({ hasText: 'National Car Insurance' });
            await national.waitFor({ state: 'visible', timeout: 10000 });
            await TestUtil.click(national, 'National insurance clicked');
        }

        await TestUtil.fill(this.Regnum.nth(0), 'MH-01-KJ-1927', 'Invalid number entered');
        await TestUtil.click(this.GetQuotes, 'get Quotes clicked');
        await expect(this.Errormsg).toHaveText('Enter valid registration number');
        await TestUtil.fill(this.Regnum.nth(0), 'MH12UA7577', 'Entred valid Registration number');
        if (this.isMobileView) {
            const mobileGetQuotes = this.page.getByRole('button', { name: 'Get Quotes', exact: true }).first();
            await TestUtil.click(mobileGetQuotes, 'Get Quotes clicked');
            await this.page.waitForTimeout(2000);
            await this.page.goto(
                'https://www.turtlemintinsurance.com/car-insurance/national/',
                { waitUntil: 'domcontentloaded', timeout: 30000 }
            );
        } else {
            await TestUtil.click(this.GetQuotes, 'Get Quotes Clikced');
            await expect(this.carInfotext).toBeVisible();
            await TestUtil.click(this.back, 'Back clicked');
            await expect(this.QuoteWithoutCar.nth(0)).toBeVisible();
        }

        if (this.isMobileView) {
            await expect(this.CSR.nth(0)).toHaveText('86%');
            await expect(this.CSR.nth(2)).toHaveText('94.67%');
        } else {
            await expect(this.CSR.nth(0)).toHaveText('86%');
            await expect(this.CSR.nth(2)).toHaveText('94.67%');
        }

        // Cashless Garage
        await TestUtil.click(this.CashlessGarage, 'Cashless garage Clicked');
        await expect(this.GarageListNational).toBeVisible();
        await expect(this.placeholderSearch).toBeVisible();
        await TestUtil.click(this.GarageListNational, 'Check cashless garages list clicked');
        await this.page.waitForTimeout(2000);
        await expect(this.GarageText).toHaveText('National Cashless Garages List');

        if (!this.isMobileView) {
            await this.page.goBack();
            await this.page.waitForTimeout(2000);
        }

        await TestUtil.click(this.Pune.nth(1), 'Pune clicked in cashless garage');
        await this.page.waitForTimeout(2000);

        if (this.isMobileView) {
            await this.page.goto(
                'https://www.turtlemintinsurance.com/car-insurance/national/',
                { waitUntil: 'domcontentloaded', timeout: 30000 }
            );
        } else {
            await this.page.goBack();
        }

        // Add-ons
        await this.page.waitForTimeout(2000);
        const add = await this.Addons.allTextContents();
        console.log('Add-Ons: ', add);
        await expect(add.length).toBe(5);

        // Customer care
        await this.Customercare.scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(2000);
        await expect(this.CustomercareNumber.nth(1)).toHaveText('1800 3450 330');
        await expect(this.CustomercareNumber.nth(3)).toHaveText('customer.support@nic.co.in');
    }
}