import { Locator, Page, FrameLocator, TestInfo } from '@playwright/test';
// import { allure } from "allure-playwright";  
import * as allure from "allure-js-commons";
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);



export class TestUtil {

  static async DatePicker(
    frame: FrameLocator,
    year: string,
    month: string,
    date: string
  ) {

    // Open calendar
    await frame.locator("//input[@placeholder='dd/mm/yyyy']").click();

    // Select year
    await frame
      .locator("//select[@class='dateWrapperSelect']")
      .nth(0)
      .selectOption(year);

    // Select month
    await frame
      .locator("(//select[@class='dateWrapperSelect'])")
      .nth(1)
      .selectOption({ label: month });

    // Select date
    await frame
      .locator("//div[contains(@class,'react-datepicker__day') and not(contains(@class,'react-datepicker__day--outside-month')) and @aria-disabled='false']")
      .filter({ hasText: date })
      .first()
      .click();
  }


  static async click(locator: Locator, step?: string) {
    await TestUtil.dismissHomepageModal(locator.page());
    await locator.waitFor({ state: "visible", timeout: 60000 });
    // await locator.scrollIntoViewIfNeeded();
    await locator.click();

    if (step) console.log(" AUTOMATION_LOG: ==> ", step);
  }

  static async step(name: string) {
    await allure.step(name, async () => { });
  }

  static async fill(locator: Locator, value: string, step?: string) {
    await locator.waitFor({ state: "visible", timeout: 20000 });
    await locator.scrollIntoViewIfNeeded();
    // fill new value
    await locator.fill(value);

    if (step) console.log(" AUTOMATION_LOG: ==> ", step);
  }

  static async pressSequentially(locator: Locator, value: string, step?: string) {
    await locator.waitFor({ state: "visible", timeout: 20000 });
    await locator.scrollIntoViewIfNeeded();

    // Enter value character by character
    await locator.pressSequentially(value, { delay: 100 });

    if (step) console.log(" AUTOMATION_LOG: ==> ", step);
  }

  static async screenshot(page: Page) {
    const buffer = await page.screenshot({ fullPage: true });

    await allure.attachment(
      "Screenshot",
      buffer,
      "image/png"
    );
  }
  // ---------- STANDALONE COMP ADDONS ----------
  Addons_Count_Standalone_Comp(): string[] {
    return [
      "Zero Depreciation",
      "PA Owner Driver",
      "Secure Towing",
      "IMT 23",
      "IMT 34",
      "Legal Liability Paid Driver",
      "Legal Liability Cleaner",
      "Legal Liability Conductor",
      "Legal Liability Coolies",
      "Geographic Extension",
      "Legal liability for Non-Fare Paying Passengers"
    ];
  }
  Addons_Count_GCV_Automatic(): string[] {
    return [
      "Zero Depreciation",
      "PA Owner Driver",
      "Secure Towing",
      "IMT 23",
      "IMT 34",
      "Legal Liability Paid Driver",
      "Legal Liability Cleaner",
      "Legal Liability Conductor",
      "Legal Liability Coolies",
      "Geographic Extension",
      "Legal liability for Non-Fare Paying Passengers"
    ];
  }
  Addons_Count_GCV_Standalone_TP(): string[] {
    return [
      "PA Owner Driver",
      "IMT 34",
      "Legal Liability Paid Driver",
      "Legal Liability Cleaner",
      "Legal Liability Conductor",
      "Legal Liability Coolies",
      "Geographic Extension",
      "Legal liability for Non-Fare Paying Passengers"
    ];
  }
  Addons_Count_PCV_Automatic(): string[] {
    return [
      "Zero Depreciation",
      "PA Owner Driver",
      "IMT 34",
      "Secure Towing",
      "Legal Liability Paid Driver",
      "Legal Liability Cleaner",
      "Legal Liability Conductor",
      "Legal Liability Coolies",
      "Geographic Extension",
      "Legal liability for Non-Fare Paying Passengers"
    ];
  }



  // ---------- GET EXPECTED ADDONS ----------
  async getExpectedAddons(methodName: string): Promise<string[]> {

    if (methodName === "Roll_GCVStandalone") {
      console.log("Roll standalone list return");
      return this.Addons_Count_Standalone_Comp();
    }

    if (methodName === "QIS_GCV_Automatic") {
      return this.Addons_Count_GCV_Automatic();
    }

    if (methodName === "QIS_PCV_Automatic") {
      return this.Addons_Count_PCV_Automatic();
    }

    if (methodName === "GCV_Stand_TP") {
      return this.Addons_Count_GCV_Standalone_TP();
    }


    throw new Error(
      `No expected addon list mapped for test method: ${methodName}`
    );
  }
  static generateRandomPolicyNo(len: number): string {

    const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    let result = "";

    for (let i = 0; i < len; i++) {
      result += chars.charAt(
        Math.floor(Math.random() * chars.length)
      );
    }

    return result;
  }
  static generateRandommobileNo(len: number): string {

    const chars = "0123456789";

    let result = "";

    for (let i = 0; i < len; i++) {
      result += chars.charAt(
        Math.floor(Math.random() * chars.length)
      );
    }

    return result;
  }
  static getRandomTransactionNo(): string {

    const number = Math.floor(Math.random() * 999999);

    // pad to 7 digits
    return number.toString().padStart(7, "0");
  }

  static async dismissHomepageModal(page: Page): Promise<void> {
    const modal = page.locator('#tm_popups_1.show');

    if (await modal.isVisible().catch(() => false)) {
      const closeButton = modal.locator('button.close, [data-bs-dismiss="modal"], .btn-close').first();

      if (await closeButton.count()) {
        await closeButton.click({ force: true }).catch(() => undefined);
      }

      await modal.evaluate((element) => {
        element.classList.remove('show');
        element.setAttribute('aria-hidden', 'true');
        element.style.display = 'none';
      }).catch(() => undefined);

      await page.locator('.modal-backdrop').evaluateAll((backdrops) => {
        backdrops.forEach((backdrop) => backdrop.remove());
      }).catch(() => undefined);

      await page.locator('body').evaluate((body) => {
        body.classList.remove('modal-open');
        body.style.removeProperty('overflow');
        body.style.removeProperty('padding-right');
      }).catch(() => undefined);
    }
  }

  static async handleNewTab(page: Page, locator: Locator, message: string): Promise<Page> {

    await TestUtil.dismissHomepageModal(page);
    const newTabPromise = page.waitForEvent('popup');
    // Waiting for a new tab to open

    await TestUtil.click(locator, message);
    // Clicking the element that opens a new tab

    const newTab = await newTabPromise;
    // Capturing the newly opened tab

    await newTab.waitForLoadState('domcontentloaded', { timeout: 15000 }).catch(() => undefined);
    // Waiting briefly; external pages (for example app stores) may keep redirecting or loading.

    return newTab;
    // Returning the new tab for further actions and validations
  }

  static responsiveLocator(
    isMobileView: boolean,
    mobileLocator: Locator,
    webLocator: Locator
  ): Locator {
    return isMobileView ? mobileLocator : webLocator;
  }

  ///To check mobile flow
  /// first it will check wether its running on mopbile or web and based on that it will click
  static async responsiveClick(
    isMobileView: boolean,
    target: Locator,
    targetMessage: string,
    mobilePreClickElement?: Locator,
    preClickMessage: string = 'Mobile pre-click element clicked'
  ): Promise<void> {

    if (isMobileView && mobilePreClickElement) {
      await TestUtil.click(mobilePreClickElement, preClickMessage);
    }

    await TestUtil.click(target, targetMessage);
  }




  static async getLatestOtpFromLogs(
    phoneNumber: string,
    podPrefix: string,
    namespace: string,
    retries: number = 6,
    retryDelayMs: number = 5000
  ): Promise<string> {

    let lastError: unknown;

    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        // Find matching pods
        const { stdout: pods } = await execFileAsync(
          'kubectl',
          ['get', 'pods', '-n', namespace, '-o', 'name'],
          { timeout: 15000 }
        );

        const podNames = pods.split(/\r?\n/)
          .filter(pod => pod.startsWith(`pod/${podPrefix}-`));

        if (!podNames.length) {
          throw new Error(`Pod not found: ${podPrefix} in namespace ${namespace}`);
        }


        let latestOtp: string | null = null;

        // Fetch logs and extract OTP
        for (const pod of podNames) {
          const { stdout } = await execFileAsync(
            'kubectl',
            ['logs', pod.replace('pod/', ''), '-n', namespace, '--since=10m'],
            {
              timeout: 15000,
              maxBuffer: 10 * 1024 * 1024
            }
          );

          for (const line of stdout.split(/\r?\n/)) {
            if (line.includes('Generated OTP') && line.includes(phoneNumber)) {
              const match = line.match(/\bis\s+(\d{4})\b/);
              if (match) latestOtp = match[1];
            }
          }
        }

        if (latestOtp) {
          console.log(`Latest OTP: ${latestOtp}`);
          return latestOtp;
        }

        throw new Error(`OTP not found for ${phoneNumber} in ${namespace}`);
      } catch (error) {
        lastError = error;
        const message = error instanceof Error ? error.message : String(error);
        console.log(`OTP log attempt ${attempt}/${retries} failed: ${message}`);

        if (attempt < retries) {
          await new Promise(resolve => setTimeout(resolve, retryDelayMs));
        }
      }
    }

    throw new Error(
      `Unable to retrieve OTP for ${phoneNumber} after ${retries} attempts. `
      + (lastError instanceof Error ? lastError.message : String(lastError))
    );
  }



}