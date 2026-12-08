import { expect, Locator, Page } from "@playwright/test";
import { TestUtil } from "../Utils/TestUtil.page.ts";
import { Assert } from "node:assert";

export class Homepage {

    readonly page: Page;
    readonly car: Locator;
    readonly bike: Locator;
    readonly health: Locator;
    readonly life: Locator;
    readonly claim: Locator;
    readonly becomePSOP: Locator;
    readonly download: Locator;
    readonly logo: Locator;
    readonly mob: Locator;
    readonly email: Locator;
    readonly bike1: Locator;
    readonly text: Locator;
    readonly car1: Locator;
    readonly health1: Locator;
    readonly term1: Locator;
    readonly invest: Locator;
    readonly child: Locator;
    readonly pension: Locator;
    readonly CompareQuote: Locator;
    readonly connectExpert: Locator;
    readonly downloadApp: Locator;
    readonly BikeBajaj: Locator;
    readonly car2: Locator;
    readonly Health2: Locator;
    readonly Life2: Locator;
    readonly CarBajaj: Locator;
    readonly HealthBajaj: Locator;
    readonly LifeBajaj: Locator;
    readonly advisorLife: Locator;
    readonly advisorCar: Locator;
    readonly advisorBike: Locator;
    readonly advisorhealth: Locator;
    readonly FindNearbyCta: Locator;
    readonly pincode: Locator;
    readonly submit: Locator;
    readonly expert: Locator;
    readonly ExpertHelth: Locator;
    readonly ExpertLife: Locator;
    readonly ExpertMotor: Locator;
    readonly ReasonPurchase: Locator;
    readonly ReasonRenew: Locator;
    readonly ReasonReview: Locator;
    readonly save: Locator;
    readonly name: Locator;
    readonly number: Locator;
    readonly OTP: Locator;
    readonly otp1: Locator;
    readonly otp2: Locator;
    readonly otp3: Locator;
    readonly otp4: Locator;
    readonly blog: Locator;
    readonly bikeBlog: Locator;
    readonly carBlog: Locator;
    readonly HealthBlog: Locator;
    readonly lifeBlog: Locator;
    readonly blogbike: Locator;
    readonly blogcar: Locator;
    readonly bloghealth: Locator;
    readonly bloglife: Locator;
    readonly BlogText: Locator;






    ///Mobile view

    readonly menu: Locator;
    readonly isMobileView: boolean; /// to check wether opened windo is in mobile view or web view based on width


    constructor(page: Page) {
        this.page = page;
        this.isMobileView = (page.viewportSize()?.width ?? 1280) <= 768;

        this.car = page.locator("(//a[@href='/car-insurance/'])[1]");
        this.bike = page.locator("(//a[@href='/bike-insurance/'])[1]");
        this.health = page.locator("(//a[@href='/health-insurance/'])[1]");
        this.life = page.locator("(//a[@href='/life-insurance/'])[1]");
        this.claim = page.locator("//a[@title='Raise A Claim']");
        this.becomePSOP = page.locator("(//a[@href='https://turtlemintpro.onelink.me/vFlk/1aae1fe7'])[1]");
        this.download = page.locator("//a[@href='https://turtlemint.onelink.me/b9Hg/v6fe09ml']");
        // this.logo = page.locator(this.isMobileView ? "(//img[@alt='Turtlemint Insurance'])[2]" : "(//img[@alt='Turtlemint Insurance'])[1]");
        this.logo = page.locator("(//img[@alt='Turtlemint Insurance'])[1]");

        this.mob = page.locator("(//a[@href='tel:18002676010'])[1]");
        this.email = page.locator("(//a[@href='mailto:support@turtlemint.com'])[1]");
        this.bike1 = page.locator("(//a[@title='Bike Insurance'])[1]");
        this.text = page.locator("//span[text()='Create a Bike Insurance quote']");
        this.car1 = page.locator("(//a[@title='Car Insurance'])[1]");
        this.health1 = page.locator("(//a[@title='Health Insurance'])[1]");
        this.term1 = page.locator("(//a[@title='Term Insurance'])[2]");
        this.invest = page.locator("(//a[@title='Investment Tax Planning'])[1]");
        this.child = page.locator("(//a[@title='Saving For Child'])[1]");
        this.pension = page.locator("//a[@title='Pension & Retirement']");
        this.CompareQuote = page.locator("//a[@href='#get-quote']");
        this.connectExpert = page.locator("//a[text()='Connect With Our Experts']");
        this.downloadApp = page.locator("//a[@href='https://turtlemint.onelink.me/b9Hg/0hkazw9s']");
        this.BikeBajaj = page.locator("(//a[@title='Bajaj Bike Insurance'])[2]");
        this.car2 = page.locator("//button[@id='pills-car-tab']")
        this.CarBajaj = page.locator("(//a[@title='Bajaj Car Insurance'])[2]");
        this.Health2 = page.locator("//button[@id='pills-health-tab']")
        this.HealthBajaj = page.locator("(//a[@title='Bajaj Health Insurance'])[2]");
        this.Life2 = page.locator("//button[@id='pills-life-tab']")
        this.LifeBajaj = page.locator("(//a[@title='Bajaj Allianz Life Insurance'])");
        this.advisorLife = page.locator("//label[@for='tm-life-insurance']");
        this.advisorCar = page.locator("//label[@for='tm-car-insurance']");
        this.advisorhealth = page.locator("//label[@for='tm-health-insurance']");
        this.advisorBike = page.locator("//label[@for='tm-bike-insurance']");
        this.FindNearbyCta = page.locator("//button[text()='Find Nearby Advisor']");
        this.pincode = page.locator("//input[@type='number']");
        this.submit = page.locator("//button[text()='Submit']")
        // this.expert = page.locator("//img[@src='https://www.wpc.sanity.turtle-feature.com/wp-content/themes/turtlemint/expert-calling-widget/images/expert-img.webp']");
        /// Ternary Operator: ? means TRUE (Mobile), : means FALSE (Desktop)
        /// Mobile uses the 2nd matching image [2], Desktop uses the 1st matching image [1]
        this.expert = page.locator(
            page.url().includes('sanity.turtle-feature.com')
                ? "//img[@src='https://www.wpc.sanity.turtle-feature.com/wp-content/themes/turtlemint/expert-calling-widget/images/expert-img.webp']"
                : "//img[@src='https://www.turtlemintinsurance.com/wp-content/themes/turtlemint/expert-calling-widget/images/expert-img.webp']"
        );
        this.ExpertHelth = page.locator("//label[@for='ec-health']");
        this.ExpertLife = page.locator("//label[@for='ec-life']");
        this.ExpertMotor = page.locator("//label[@for='ec-motor']");
        this.ReasonPurchase = page.locator("//label[@for='purchase-a-new-policy']");
        this.ReasonRenew = page.locator("//label[@for='renew-policy']");
        this.ReasonReview = page.locator("//label[@for='review-insurance-portfolio']");
        this.save = page.locator("//button[text()='Save & Next']");
        this.name = page.locator("//input[@id='ec-name']");
        this.number = page.locator("//input[@id='ec-phone']");
        this.OTP = page.locator("//button[text()='Send OTP']");
        this.otp1 = page.locator("//input[@id='ec-otp-1']");
        this.otp2 = page.locator("//input[@id='ec-otp-2']");
        this.otp3 = page.locator("//input[@id='ec-otp-3']");
        this.otp4 = page.locator("//input[@id='ec-otp-4']");

        this.blog = page.locator("//h2[text()='Insurance Blogs']");
        this.blogbike = page.locator("//button[@id='pills-blog-bike-tab']");
        this.blogcar = page.locator("//button[@id='pills-blog-car-tab']");
        this.bloghealth = page.locator("//button[@id='pills-blog-health-tab']");
        this.bloglife = page.locator("//button[@id='pills-blog-life-tab']");
        this.bikeBlog = page.locator("//a[@title='Two-Wheeler Renewal is Not only Easy but is also the Right Thing to Do!']");
        this.carBlog = page.locator("//a[@title='What is Insured Declared Value (IDV) and How to USE IDV Calculator?']");
        this.HealthBlog = page.locator("//a[@title='GST Reform 2025: No More GST on Health Insurance Premiums in India']");
        this.lifeBlog = page.locator("//a[@title='Top Life Insurance Companies in India (Updated List 2024)']");
        this.BlogText = page.locator(
            this.isMobileView
                ? "//a[text()='Get Best Insurance Quotes For']"
                : "//p[text()='Get Best Insurance Quotes For']");

        ///Mobile
        this.menu = page.locator("//div[contains(@class,'tm-hamburger')]//div[contains(@class,'bg-bars')]");




    }


    async Home() {
        // Main navigation
        await TestUtil.responsiveClick(this.isMobileView, this.car, 'Car clicked', this.menu, 'Hamburger clicked');
        await TestUtil.responsiveClick(this.isMobileView, this.bike, 'Bike clicked', this.menu, 'Hamburger clicked');
        await TestUtil.responsiveClick(this.isMobileView, this.health, 'Health clicked', this.menu, 'Hamburger clicked');
        await TestUtil.responsiveClick(this.isMobileView, this.life, 'Life clicked', this.menu, 'Hamburger clicked');
        await TestUtil.responsiveClick(this.isMobileView, this.claim, 'Raise claim clicked', this.menu, 'Hamburger clicked');
        // Screenshot and validations
        await TestUtil.screenshot(this.page);
        await expect(this.download).toBeVisible();
        await expect(this.mob).toHaveText('1800 2676010');
        await expect(this.email).toHaveText('support@turtlemint.com');
        // Become POSP
        await TestUtil.responsiveClick(this.isMobileView, this.becomePSOP, 'Become POSP clicked', this.menu, 'menu clicked');

        await this.page.goBack();
        await TestUtil.click(this.logo, 'Logo clicked')

        // await TestUtil.click(this.bike1,'Bike redirection clicked');
        const newTab = await TestUtil.handleNewTab(this.page, this.bike1, 'Bike clicked')
        console.log(newTab.url());
        await this.page.waitForTimeout(2000);
        if (this.isMobileView) {
            await expect(newTab.getByText('Enter Registration Number')).toBeVisible();
        } else {
            await expect(newTab.getByText('Create a Bike Insurance quote')).toBeVisible();
        }
        await newTab.close();
        await this.page.bringToFront();

        const car = await TestUtil.handleNewTab(this.page, this.car1, 'Car redirection clicked');
        console.log(car.url());
        await this.page.waitForTimeout(2000);
        if (this.isMobileView) {
            await expect(car.getByText('Enter Registration Number')).toBeVisible();
        } else {
            await expect(car.getByText('Create a Car Insurance quote')).toBeVisible();
        }
        await car.close();

        // Health Insurance redirection
        const health = await TestUtil.handleNewTab(this.page, this.health1, 'Health redirection clicked');
        console.log(health.url()); // Getting Health page URL
        await this.page.waitForTimeout(2000);
        if (this.isMobileView) {
            await expect(health.getByText("What is the proposer’s gender?")).toBeVisible();
        } else {
            await expect(health.getByText('Health Profile')).toBeVisible(); // Validating Health Insurance text
        }
        await health.close(); // Closing Health tab


        // Term Insurance redirection
        const term = await TestUtil.handleNewTab(this.page, this.term1, 'Term redirection clicked');
        console.log(term.url()); // Getting Term page URL
        await this.page.waitForTimeout(2000);
        await expect(term.getByText('Tell us about the Insured...').nth(0)).toBeVisible(); // Validating Term Insurance text
        await term.close(); // Closing Term tabCustomer Details




        // Investment Tax Planning redirection
        const investment = await TestUtil.handleNewTab(this.page, this.invest, 'Investment redirection clicked');
        console.log(investment.url()); // Getting Investment page URL
        await this.page.waitForTimeout(2000);
        await expect(investment.getByText('Tell us about the Insured').nth(0)).toBeVisible(); // Validating Investment Tax Planning text
        await investment.close(); // Closing Investment tab


        // Saving For Child redirection
        const childPage = await TestUtil.handleNewTab(this.page, this.child, 'Child Savings redirection clicked');
        console.log(childPage.url()); // Getting Child Savings page URL
        await this.page.waitForTimeout(2000);
        await expect(childPage.getByText('Tell us about the Insured').nth(0)).toBeVisible();// Validating Saving For Child text
        await childPage.close(); // Closing Child Savings tab


        // Pension & Retirement redirection
        const pension = await TestUtil.handleNewTab(this.page, this.pension, 'Pension redirection clicked');
        console.log(pension.url()); // Getting Pension page URL
        await this.page.waitForTimeout(2000);
        await expect(pension.getByText('Tell us about the Insured')).toBeVisible(); // Validating Pension & Retirement text
        await pension.close(); // Closing Pension tab

        /// Turtlemint Insurance With You On Every Step
        await expect(this.CompareQuote).toBeVisible();
        await expect(this.connectExpert).toBeVisible();

        const app = await TestUtil.handleNewTab(this.page, this.downloadApp, 'Download app clicked');
        console.log(app.url());
        await TestUtil.screenshot(app);
        await expect(app.getByText('Turtlemint Insurance & Claims')).toBeVisible();
        await app.close();

        /// Our Partners
        await expect(this.BikeBajaj).toBeVisible();
        await TestUtil.click(this.car2, 'car clicked')
        await expect(this.CarBajaj).toBeVisible();
        await TestUtil.click(this.Health2, 'Health clicked')
        await expect(this.HealthBajaj).toBeVisible();
        await TestUtil.click(this.Life2, 'Life clicked')
        await expect(this.LifeBajaj).toBeVisible();

        /// Find advisor
        /// LIFE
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
        console.log(this.page.url());
        this.page.goBack();
        await this.page.waitForTimeout(1000);
        this.page.goBack();

        /// CAR
        await TestUtil.click(this.advisorCar, 'Car selected in find advisor');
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
        console.log(this.page.url());
        this.page.goBack();
        await this.page.waitForTimeout(1000);
        this.page.goBack();

        /// BIKE
        await TestUtil.click(this.advisorBike, 'Bike selected in find advisor');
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
        console.log(this.page.url());
        this.page.goBack();
        await this.page.waitForTimeout(1000);
        this.page.goBack();

        /// HEALTH
        await TestUtil.click(this.advisorhealth, 'Health selected in find advisor');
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
        await this.page.waitForTimeout(1000);
        await TestUtil.screenshot(this.page);
        console.log(this.page.url());
        await TestUtil.click(this.logo, 'Logo clicked')

        await expect(this.blog).toBeVisible({ timeout: 2000 });
        await TestUtil.click(this.blogbike, 'Bike cliked inside blog');
        await TestUtil.click(this.bikeBlog, 'Bike blog cliked');
        await expect(this.BlogText.nth(0)).toBeVisible({ timeout: 2000 });
        await TestUtil.click(this.logo, 'Logo clicked');
        await TestUtil.click(this.blogcar, 'Car cliked inside blog');
        await TestUtil.click(this.carBlog, 'Car blog clicked');
        await expect(this.BlogText.nth(0)).toBeVisible({ timeout: 2000 });
        await TestUtil.click(this.logo, 'Logo clicked')
        await TestUtil.click(this.bloghealth, 'Health click inside blog');
        await TestUtil.click(this.HealthBlog, 'Health blog clicked');
        await expect(this.BlogText.nth(0)).toBeVisible({ timeout: 2000 });
        await TestUtil.click(this.logo, 'Logo clicked');
        await TestUtil.click(this.bloglife, 'Life clicked inside blog');
        await TestUtil.click(this.lifeBlog, 'Life blog clicked');
        await expect(this.BlogText.nth(0)).toBeVisible({ timeout: 2000 });
        await this.page.waitForTimeout(3000);

        await TestUtil.click(this.logo, 'Logo clicked');

    }

    async Expertcall() {
        await TestUtil.click(this.expert, 'Expert call widget clicked');
        await TestUtil.click(this.ExpertHelth, "Health verticle selected");
        await this.page.waitForTimeout(3000);
        await TestUtil.click(this.save, 'Save and next clicked');
        await expect(this.ReasonPurchase).toBeVisible({ timeout: 10000 });
        await TestUtil.click(this.ReasonPurchase, 'purchase a new policy selected');
        await TestUtil.click(this.ReasonRenew, 'Renew policy selected');
        await TestUtil.click(this.ReasonReview, 'review insurnace portfolio selected');
        await TestUtil.click(this.save, 'Save and next clicked');
        await TestUtil.fill(this.name, "Suraj garud", 'Name entered');
        await TestUtil.fill(this.number, "8208805844", 'Mobile Number entered');
        await TestUtil.screenshot(this.page);
        await TestUtil.click(this.OTP, 'send otp clicked');
        await TestUtil.screenshot(this.page);

        const isJenkins = !!process.env.JENKINS_URL;
        const isSanityUrl = this.page.url().includes('sanity.turtle-feature.com')
            || !!process.env.BASE_URL?.includes('sanity.turtle-feature.com');

        if (isJenkins) {
            await expect(this.otp1).toBeVisible({ timeout: 15000 });
            console.log('OTP entry skipped on Jenkins; OTP popup reached successfully');
            
            await TestUtil.screenshot(this.page);
        } else if (isSanityUrl) {
            await expect(this.otp1).toBeVisible({ timeout: 15000 });
            const otp = await TestUtil.getLatestOtpFromLogs(
                '8208805844',
                'auth-service-v2',
                process.env.OTP_NAMESPACE || 'sanity',
                12,
                5000
            );
            const digits = otp.split('');
            console.log('OTP received:', otp);
            await TestUtil.fill(this.otp1, digits[0], 'OTP digit 1 entered');
            await TestUtil.fill(this.otp2, digits[1], 'OTP digit 2 entered');
            await TestUtil.fill(this.otp3, digits[2], 'OTP digit 3 entered');
            await TestUtil.fill(this.otp4, digits[3], 'OTP digit 4 entered');
        }

    }

}