import { expect, Locator, Page } from "@playwright/test";
import { TestUtil } from "../Utils/TestUtil.page.ts";
import { textSync } from "node:stream/iter";


export class advisor {
    readonly page: Page;
    readonly advisorLife: Locator;
    readonly advisorCar: Locator;
    readonly advisorBike: Locator;
    readonly advisorhealth: Locator;
    readonly FindNearbyCta: Locator;
    readonly pincode: Locator;
    readonly submit: Locator;
    readonly touch: Locator;
    readonly Name: Locator;
    readonly mob: Locator;
    readonly text: Locator;
    readonly Resend: Locator;

    constructor(page: Page) {
        this.page = page;
        this.advisorLife = page.locator("//label[@for='tm-life-insurance']");
        this.advisorCar = page.locator("//label[@for='tm-car-insurance']");
        this.advisorhealth = page.locator("//label[@for='tm-health-insurance']");
        this.advisorBike = page.locator("//label[@for='tm-bike-insurance']");
        this.FindNearbyCta = page.locator("//button[text()='Find Nearby Advisor']");
        this.pincode = page.locator("//input[@type='number']");
        this.submit = page.locator("//button[text()='Submit']")
        this.touch = page.locator("//a[text()='Get In Touch']");
        this.Name = page.locator("//input[@id='tm-name']");
        this.mob = page.locator("//input[@id='tm-mobileNo']");
        this.text = page.locator("//p[text()='OTP Verification']");
        this.Resend = page.locator("//span[text()='Resend code']");
    }
    


    async findAdvisor() {
        await TestUtil.click(this.advisorLife, 'Life selected in find advisor');
        await TestUtil.click(this.FindNearbyCta, 'Find Nearby Advisor clicked');
        await TestUtil.fill(this.pincode.nth(0), '4', '4 entered')
        await TestUtil.fill(this.pincode.nth(1), '1', '1 entered');
        await TestUtil.fill(this.pincode.nth(2), '1', '1 entered');
        await TestUtil.fill(this.pincode.nth(3), '0', '0 entered');
        await TestUtil.fill(this.pincode.nth(4), '2', '2 entered');
        await TestUtil.fill(this.pincode.nth(5), '8', '8 entered');
        if (await this.submit.isEnabled().catch(() => false)) {
            await this.page.waitForTimeout(2000);
            await TestUtil.click(this.submit.nth(0), 'Submit clicked');
        }
        else {
            await this.pincode.nth(5).click();
            // Focusing on the last pincode field

            await this.pincode.nth(5).press('Backspace');
            // Deleting the last digit

            await this.pincode.nth(5).pressSequentially('8');
            // Re-entering 8 using keyboard events

            await expect(this.submit.nth(0)).toBeEnabled({ timeout: 5000 });
            // Waiting until Submit becomes enabled

            await TestUtil.click(this.submit.nth(0), 'Submit clicked');
            // Clicking Submit

        }
        await this.page.waitForTimeout(3000);
        await TestUtil.screenshot(this.page);
        await TestUtil.click(this.touch.nth(0), 'Get in touch clicked');
        await TestUtil.fill(this.Name, 'Suraj Garud Test', 'Name clicked');
        await TestUtil.pressSequentially(this.mob, '6999912345', 'Mobile entered');
        // await TestUtil.fill(this.mob, '8208805844', 'Name clicked');
        await TestUtil.click(this.submit.nth(1), 'Submit clicked');
        await TestUtil.screenshot(this.page);
        if (this.page.url().includes("turtlemintinsurance")) {
            await expect(this.text).toBeVisible();
            await TestUtil.screenshot(this.page);
        }
    }

}