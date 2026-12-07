# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: RedirectionHome.spec.ts >> FindAdvisorePage
- Location: tests/RedirectionHome.spec.ts:16:1

# Error details

```
Error: expect(locator).toBeEnabled() failed

Locator:  locator('//button[text()=\'Submit\']').first()
Expected: enabled
Received: disabled
Timeout:  5000ms

Call log:
  - Expect "toBeEnabled" locator('//button[text()=\'Submit\']').first() with timeout 5000ms
  - waiting for locator('//button[text()=\'Submit\']').first()
    14 × locator resolved to <button disabled class="tm-button">Submit</button>
       - unexpected value "disabled"

```

```yaml
- button "Submit" [disabled]
```

# Test source

```ts
  1  | import { expect, Locator, Page } from "@playwright/test";
  2  | import { TestUtil } from "../Utils/TestUtil.page.ts";
  3  | import { textSync } from "node:stream/iter";
  4  | 
  5  | 
  6  | export class advisor {
  7  |     readonly page: Page;
  8  |     readonly advisorLife: Locator;
  9  |     readonly advisorCar: Locator;
  10 |     readonly advisorBike: Locator;
  11 |     readonly advisorhealth: Locator;
  12 |     readonly FindNearbyCta: Locator;
  13 |     readonly pincode: Locator;
  14 |     readonly submit: Locator;
  15 |     readonly touch: Locator;
  16 |     readonly Name: Locator;
  17 |     readonly mob: Locator;
  18 |     readonly text: Locator;
  19 |     readonly Resend: Locator;
  20 | 
  21 |     constructor(page: Page) {
  22 |         this.page = page;
  23 |         this.advisorLife = page.locator("//label[@for='tm-life-insurance']");
  24 |         this.advisorCar = page.locator("//label[@for='tm-car-insurance']");
  25 |         this.advisorhealth = page.locator("//label[@for='tm-health-insurance']");
  26 |         this.advisorBike = page.locator("//label[@for='tm-bike-insurance']");
  27 |         this.FindNearbyCta = page.locator("//button[text()='Find Nearby Advisor']");
  28 |         this.pincode = page.locator("//input[@type='number']");
  29 |         this.submit = page.locator("//button[text()='Submit']")
  30 |         this.touch = page.locator("//a[text()='Get In Touch']");
  31 |         this.Name = page.locator("//input[@id='tm-name']");
  32 |         this.mob = page.locator("//input[@id='tm-mobileNo']");
  33 |         this.text = page.locator("//p[text()='OTP Verification']");
  34 |         this.Resend = page.locator("//span[text()='Resend code']");
  35 |     }
  36 | 
  37 | 
  38 |     async findAdvisor() {
  39 |         await TestUtil.click(this.advisorLife, 'Life selected in find advisor');
  40 |         await TestUtil.click(this.FindNearbyCta, 'Find Nearby Advisor clicked');
  41 |         await TestUtil.fill(this.pincode.nth(0), '4', '4 entered')
  42 |         await TestUtil.fill(this.pincode.nth(1), '1', '1 entered');
  43 |         await TestUtil.fill(this.pincode.nth(2), '1', '1 entered');
  44 |         await TestUtil.fill(this.pincode.nth(3), '0', '0 entered');
  45 |         await TestUtil.fill(this.pincode.nth(4), '2', '2 entered');
  46 |         await TestUtil.fill(this.pincode.nth(5), '8', '8 entered');
  47 |         if (await this.submit.isEnabled().catch(() => false)) {
  48 |             await this.page.waitForTimeout(2000);
  49 |             await TestUtil.click(this.submit.nth(0), 'Submit clicked');
  50 |         }
  51 |         else {
  52 |             await this.pincode.nth(5).click();
  53 |             // Focusing on the last pincode field
  54 | 
  55 |             await this.pincode.nth(5).press('Backspace');
  56 |             // Deleting the last digit
  57 | 
  58 |             await this.pincode.nth(5).pressSequentially('8');
  59 |             // Re-entering 8 using keyboard events
  60 | 
> 61 |             await expect(this.submit.nth(0)).toBeEnabled({ timeout: 5000 });
     |                                              ^ Error: expect(locator).toBeEnabled() failed
  62 |             // Waiting until Submit becomes enabled
  63 | 
  64 |             await TestUtil.click(this.submit.nth(0), 'Submit clicked');
  65 |             // Clicking Submit
  66 | 
  67 |         }
  68 |         await this.page.waitForTimeout(3000);
  69 |         await TestUtil.screenshot(this.page);
  70 |         await TestUtil.click(this.touch.nth(0), 'Get in touch clicked');
  71 |         await TestUtil.fill(this.Name, 'Suraj Garud Test', 'Name clicked');
  72 |         await TestUtil.pressSequentially(this.mob, '6999912345', 'Mobile entered');
  73 |         // await TestUtil.fill(this.mob, '8208805844', 'Name clicked');
  74 |         await TestUtil.click(this.submit.nth(1), 'Submit clicked');
  75 |         await TestUtil.screenshot(this.page);
  76 |         if (this.page.url().includes("turtlemintinsurance")) {
  77 |             await expect(this.text).toBeVisible();
  78 |             await TestUtil.screenshot(this.page);
  79 |         }
  80 |     }
  81 | 
  82 | }
```