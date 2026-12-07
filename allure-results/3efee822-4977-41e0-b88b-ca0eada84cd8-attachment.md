# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CarRedirection.spec.ts >> Car validation
- Location: tests/CarRedirection.spec.ts:10:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('//h1[text()=\'National Cashless Garages List\']')
Expected: "National Cashless Garages List"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" locator('//h1[text()=\'National Cashless Garages List\']') with timeout 5000ms
  - waiting for locator('//h1[text()=\'National Cashless Garages List\']')
    - waiting for "https://www.turtlemintinsurance.com/car-insurance/national/" navigation to finish...
    - navigated to "https://www.turtlemintinsurance.com/car-insurance/national/"

```

```yaml
- banner:
  - link "Turtlemint Insurance":
    - /url: https://www.turtlemintinsurance.com/
    - img "Turtlemint Insurance"
  - navigation "Primary Header Menu":
    - list "Primary Header Menu":
      - listitem:
        - link "Car":
          - /url: /car-insurance/
        - button "Car submenu"
      - listitem:
        - link "Bike":
          - /url: /bike-insurance/
        - button "Bike submenu"
      - listitem:
        - link "Health":
          - /url: /health-insurance/
        - button "Health submenu"
      - listitem:
        - link "Life":
          - /url: /life-insurance/
        - button "Life submenu"
  - navigation "Header Mobile Bottom":
    - list "Header Mobile Bottom":
      - listitem:
        - link "Raise A Claim":
          - /url: /raise-claim/
    - link "Become A PoSP With Us":
      - /url: https://turtlemintpro.onelink.me/vFlk/1aae1fe7
- link "Home":
  - /url: https://www.turtlemintinsurance.com
- text: ">"
- link "Car Insurance":
  - /url: https://www.turtlemintinsurance.com/car-insurance/
- text: ">"
- link "Car Insurance Companies":
  - /url: https://www.turtlemintinsurance.com/car-insurance/car-insurance-companies/
- text: "> National Car Insurance"
- img "National Car Insurance Logo"
- heading "National Car Insurance" [level=1]
- paragraph:
  - link "Third Party Car Insurance":
    - /url: /car-insurance/third-party-car-insurance/
- text: ","
- paragraph:
  - link "Comprehensive Car Insurance":
    - /url: /car-insurance/comprehensive-car-insurance/
- text: ","
- paragraph:
  - link "Own Damage Car Insurance":
    - /url: /car-insurance/articles/standalone-own-damage-insurance/
- textbox "Car Number (MH01MK8282)": MH12UA7577
- button "Get Quotes"
- link "Get Quotes Without Car Number":
  - /url: https://app.turtlemintinsurance.com/v2/car-insurance/car-profile/car-registration-info
- paragraph: Year of Inception
- paragraph: "1906"
- paragraph: No. of Branches
- paragraph: 2,000+
- paragraph: Cashless Garages
- paragraph: 3,100+
- navigation:
  - list:
    - listitem:
      - link "National":
        - /url: "#top"
    - listitem:
      - link "Plans":
        - /url: "#plans"
    - listitem:
      - link "Premium Calculator":
        - /url: "#premium-calculator"
    - listitem:
      - link "Features":
        - /url: "#features"
    - listitem:
      - link "Exclusions":
        - /url: "#exclusions"
    - listitem:
      - link "Renewal":
        - /url: "#renewal"
    - listitem:
      - link "Claims":
        - /url: "#claims"
    - listitem:
      - link "Customer Care":
        - /url: "#customer-care"
    - listitem:
      - link "Cashless Garages":
        - /url: "#nh-search-box"
    - listitem: More
- heading "About National Car Insurance" [level=2]
- text: National Insurance is a public sector general insurance company which is wholly owned by the Government of India. The company was first established in the year 1906 in Kolkata was nationalised in the year 1972. Due to its history, the company is trusted and very popular among individuals looking to buy general insurance policies. The company not only offers general insurance solutions in India but in Nepal as well.
- paragraph: Read More
- heading "National Claim Settlement Ratio" [level=2]
- paragraph: 86%
- paragraph: National
- paragraph: 94.67%
- paragraph: Industry Average
- paragraph: Car claim settlement ratio is the percentage of claims settled against the total claims received by the insurance company in a given fiscal year. National has a claim settlement ratio of 86%, as compared to the industry average of 94.67%.
- heading "National Car Insurance Plans Overview" [level=2]
- paragraph: "National car insurance offers 2 car insurance plans. The premium of these plans starts from Rs. 1994/yr. Details of the comprehensive coverage provided by the following 2 National car insurance plans are listed below:"
- link "Comprehensive":
  - /url: https://www.turtlemintinsurance.com/car-insurance/national/comprehensive/
- paragraph: Starting Premium- ₹ 2,757/yr
- paragraph
- paragraph: There are types of National Comprehensive plans
- list:
  - listitem:
    - strong: Comprehensive plans-
    - text: comprehensive plans are called package car insurance policies. Under these policies, coverage is allowed for third party liability as well as the damages suffered by the car. If the car is damaged and needs repairs or if it is stolen, the comprehensive policy would cover the damages and pay a claim. Personal accident cover is also available under comprehensive policies.
- paragraph
- paragraph: Read More
- button "Buy Now":
  - link "Buy Now":
    - /url: https://app.turtlemintinsurance.com/v2/car-insurance/car-profile/car-registration-info?_gl=1*7bi1bc*_ga*MjEzOTc5NzU4LjE3MDI1NTM5ODI.*_ga_RKQFLJSGZQ*MTcwMjU1Mzk4Mi4xLjEuMTcwMjU1NDM2OS42MC4wLjA
- link "Third Party":
  - /url: https://www.turtlemintinsurance.com/car-insurance/national/third-party/
- paragraph: Starting Premium- ₹ 1,994/yr
- paragraph
- paragraph: There are types of National Third Party plans
- list:
  - listitem:
    - strong: Third-party liability plans-
    - text: these plans are mandatorily required on all cars as per the directives of the Motor Vehicles Act, 1988. A third-party liability policy covers third-party liability which incurs when you physically hurt an individual or damage someone else’s property. Third-party plans might also have a personal accident cover which covers the owner/driver of the car against accidental deaths and disablements.
- paragraph
- paragraph: Read More
- button "Buy Now":
  - link "Buy Now":
    - /url: https://app.turtlemintinsurance.com/v2/car-insurance/car-profile/car-registration-info?_gl=1*7bi1bc*_ga*MjEzOTc5NzU4LjE3MDI1NTM5ODI.*_ga_RKQFLJSGZQ*MTcwMjU1Mzk4Mi4xLjEuMTcwMjU1NDM2OS42MC4wLjA
- heading "National Premium Calculator" [level=2]
- paragraph: Use our National car insurance premium calculator to estimate National car insurance premium for your car within 30 seconds
- textbox "Car Number (MH01MK8282)"
- button "Check Premium"
- link "Get Quotes Without Car Number":
  - /url: https://app.turtlemintinsurance.com/v2/car-insurance/car-profile/car-registration-info
- heading "National Cashless Garages" [level=2]
- paragraph: "National has a network of 233 cashless garages across India. To find the nearest National authorised cashless garage, enter your location below:"
- paragraph:
  - text: Search City
  - textbox "Search your city"
- link "Delhi":
  - /url: https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages/delhi/
  - paragraph: Delhi
- link "Mumbai":
  - /url: https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages/mumbai/
  - paragraph: Mumbai
- link "Pune":
  - /url: https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages/pune/
  - paragraph: Pune
- link "Kolkata":
  - /url: https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages/kolkata/
  - paragraph: Kolkata
- paragraph:
  - link "Check National Cashless Garages List":
    - /url: https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages
- heading "Add-ons Available Under National Car Insurance Plans" [level=2]
- paragraph: "Add-ons are additional coverage benefits which can be chosen voluntarily by paying an additional premium. Add-ons help increase the scope of coverage of the Car insurance policy. National Car insurance plans offer the following types of add-ons with the comprehensive policy:"
- paragraph:
  - button "Nil depreciation" [expanded]:
    - heading "Nil depreciation" [level=3]
- text: Nil depreciation which removes the effect of depreciation applicable on the car’s parts in case of a claim
- paragraph:
  - button "Nil depreciation plus" [expanded]:
    - heading "Nil depreciation plus" [level=3]
- paragraph:
  - button "Invoice protect" [expanded]:
    - heading "Invoice protect" [level=3]
- paragraph: View More
- heading "Features Of National Car Insurance Plans" [level=2]
- paragraph: Car insurance policies offered by National Insurance come with a lot of features and benefits which include the following
- list:
  - listitem: There is a range of policies to choose from. The company, therefore, offers a readymade car insurance plan to all types of customers.
  - listitem: The company has a tie-up with a large number of garages across India to facilitate easy cashless claim settlement.
  - listitem: The company enjoys the trust of individuals and its car insurance plans are quite popular.
  - listitem: The car insurance plans are affordably priced so that individuals can easily pay the premiums.
- paragraph: "Coverage under National Insurance car insurance policies:"
- list:
  - listitem: Liability suffered if an individual is physically injured or wounded by the car
  - listitem: Liability suffered if an individual is killed by the car
  - listitem: Liability suffered if the car damages any individual’s property
  - listitem: Accidental deaths or disablements wherein a lump sum benefit is paid. Sum insured for persona accident cover is INR 15 lakhs
- paragraph: Comprehensive policies, on the other hand, cover the following instances
- list:
  - listitem: Natural disasters like earthquakes, floods, landslides, subsidence, rockslides, typhoon, storm, lightning, etc.
  - listitem: Man-made disasters like riots, malicious acts, terrorist acts, strikes, theft, fire, explosion or implosion, etc.
  - listitem: Damages suffered when the car is being transported from one place to another through water, air, road or rail
- paragraph: Read More
- heading "Exclusions Under National Car Insurance Plans" [level=2]
- paragraph: Though car insurance policies offered by National Insurance Company offers a range of coverage benefits, there are some instances which are not covered under the plan. These instances are called exclusions and the common policy exclusions include the following
- list:
  - listitem: Depreciation and normal wear and tear of the car
  - listitem: Damages suffered when driving under the influence, without a valid license and outside the borders of India
  - listitem: If the car is used in violation of its limitations of use, the subsequent losses would not be covered
  - listitem: Consequential losses are not covered
  - listitem: The loss suffered due to war or war-like situations
  - listitem: Claims because of contractual liability
- paragraph: Read More
- heading "How To Raise A Claim Under National Car Insurance" [level=2]
- list:
  - listitem:
    - strong: If there is a third party claim
- paragraph: "If you have harmed a third party or damaged someone’s property, the claim process would be as follows:"
- list:
  - listitem: Inform the insurance company immediately after a claim
  - listitem: File an FIR with the local police authority
  - listitem: The claim would be handled by the motor accidents tribunal
  - listitem: The tribunal would rule the liability that you have incurred for the damages caused
  - listitem:
    - text: The liability would then be paid by the insurance company and the claim would be settled
    - list:
      - listitem:
        - strong: If your own car is damaged
- paragraph: If your car itself suffers damages, it is called own damage claim. In that case, the steps are as follows
- list:
  - listitem: Inform the insurance company immediately. When you do so the company would mention the nearest tied-up garages where you should take your car. If the car is taken to a non-preferred garage, the claim is settled on reimbursement. You are required to bear the charges and the charges are then reimbursed by the insurer.
  - listitem: Once the car is in a preferred garage, the insurer’s surveyor would visit and assess the damages and prepare a report
  - listitem: The insurance company approves the claim based on the surveyor’s report
  - listitem: The repairs are then done on the car
  - listitem:
    - text: Once the repairs are complete, the insurance company settles the garage bill. You have to pay any excess cost to take delivery of the car.
    - list:
      - listitem:
        - strong: If the car is stolen
- paragraph: In case you lose your car to theft, the following steps would have to be taken
- list:
  - listitem: Inform the insurance company immediately
  - listitem: Inform the police and file an FIR
  - listitem: The police would try to trace your car and if they are unsuccessful, they would issue a non-traceable certificate
  - listitem: Present this certificate and the insurance company would settle your claim.
- paragraph: Another alternative for getting your car insurance claim settlements is through Turtlemint. Turtlemint offers you easy assistance in getting your claim settled at the earliest possible time. All you have to do is inform Turtlemint at their toll-free number 1800 266 0101 or at their email id claims@turtlemint.com. Once Turtlemint’s claim team is notified of the claim they would take the necessary steps to get your claim settled and you would be spared the hassles.
- paragraph: Read More
- heading "Documents Required For Claims" [level=2]
- paragraph: When you raise a claim for your car insurance policy, various documents are required. These include the following
- list:
  - listitem: Claim form
  - listitem: Copy of RC book of the car
  - listitem: Copy of PUC certificate
  - listitem: Copy of your driving license
  - listitem: Your KYC documents
  - listitem: Police FIR for third party and theft claims
- paragraph: Read More
- heading "National Customer Care" [level=2]
- paragraph: Customer Care Number
- paragraph:
  - link "1800 3450 330":
    - /url: tel:18003450330
- paragraph: Email ID
- paragraph:
  - link "customer.support@nic.co.in":
    - /url: mailto:customer.support@nic.co.in
- heading "National Car Insurance Renewal Process" [level=2]
- paragraph: If you are an existing customer of National Insurance Company and want to renew its car’s insurance policy you can do so online. The process is simple and includes the following steps
- list:
  - listitem: Visit the company’s website at https://nationalinsurance.nic.co.in/en/ and choose ‘Motor’ under the tab ‘Products’
  - listitem: A new page would open where, at the bottom, you have the option to renew the policy online. Click on ‘Renew Existing Policy’ and a new tab would open
  - listitem: You would have to enter your policy number and a Captcha code shown on the screen and select ‘Renew policy’
  - listitem: You would be able to check your existing policy details and the terms of renewal
  - listitem: Pay the renewal premium online and your policy would be renewed
- paragraph: Turtlemint also offers you an easy solution for renewing your National Insurance car insurance policy. Through Turtlemint’s you can, in fact, renew your policy after assessing other available car insurance plans in the market. You can, therefore, get a policy which has the best coverage benefits and comes at a reasonable premium.
- paragraph: To renew your policy through Turtlemint, the following steps would have to be taken
- list:
  - listitem: Visit www.turtlemintinsurance.com and choose ‘Car’
  - listitem: Enter the registration number of your car along with its make, model and variant, registration year and other relevant details
  - listitem: You would also have to provide the details of your existing policy and whether or not there have been claims in the last year
  - listitem: You can then provide your contact details for personalised assistance in renewing your car insurance policy
  - listitem: Thereafter Turtlemint would give you the quotes of different car insurance policies offered by leading insurance companies.
  - listitem: Choose the best policy as per your coverage requirements and premium affordability
  - listitem: Pay the premium online and the policy would be renewed instantly.
- paragraph: Read More
- paragraph: Latest Articles On National
- link "Violating Traffic Rules? You might end up Paying a Higher Motor Insurance premium Violating Traffic Rules? You might end up Paying a Higher Motor Insurance premium The Insurance Regulatory and Development Authority of India (IRDAI) continuously makes changes in insurance plans to make them relevant to the changing dynamics of the market. Recently, with respect... Sidharth Hampanavar | Feb 22, 2021":
  - /url: https://www.turtlemintinsurance.com/car-insurance/articles/violating-traffic-rules-you-might-end-up-paying-a-higher-motor-insurance-premium/
  - img "Violating Traffic Rules? You might end up Paying a Higher Motor Insurance premium"
  - paragraph: Violating Traffic Rules? You might end up Paying a Higher Motor Insurance premium
  - paragraph: The Insurance Regulatory and Development Authority of India (IRDAI) continuously makes changes in insurance plans to make them relevant to the changing dynamics of the market. Recently, with respect...
  - paragraph: Sidharth Hampanavar
  - text: "|"
  - paragraph: Feb 22, 2021
- link "Now PUC Certificate is a must for Motor Insurance renewals Now PUC Certificate is a must for Motor Insurance renewals Pollution has been a grave concern all over the world and especially in the National Capital Region (NCR), the problem is quite intense. The levels of air pollution in the NCR have been so high that... Rupanjali Mitra Basu | Sep 14, 2020":
  - /url: https://www.turtlemintinsurance.com/car-insurance/articles/now-puc-certificate-is-a-must-for-motor-insurance-renewals/
  - img "Now PUC Certificate is a must for Motor Insurance renewals"
  - paragraph: Now PUC Certificate is a must for Motor Insurance renewals
  - paragraph: Pollution has been a grave concern all over the world and especially in the National Capital Region (NCR), the problem is quite intense. The levels of air pollution in the NCR have been so high that...
  - paragraph: Rupanjali Mitra Basu
  - text: "|"
  - paragraph: Sep 14, 2020
- link "Check Vehicle Insurance Status Online Check Vehicle Insurance Status Online Vehicle insurance which is also known as motor insurance is insurance for two-wheelers, cars and commercial vehicle. The main objective of these insurance plans is to provide protection against... Rupanjali Mitra Basu | Oct 16, 2019":
  - /url: https://www.turtlemintinsurance.com/car-insurance/articles/check-vehicle-insurance-status-online/
  - img "Check Vehicle Insurance Status Online"
  - paragraph: Check Vehicle Insurance Status Online
  - paragraph: Vehicle insurance which is also known as motor insurance is insurance for two-wheelers, cars and commercial vehicle. The main objective of these insurance plans is to provide protection against...
  - paragraph: Rupanjali Mitra Basu
  - text: "|"
  - paragraph: Oct 16, 2019
- paragraph:
  - link "View All Articles":
    - /url: https://www.turtlemintinsurance.com/?s=National&category_name=car-insurance
- paragraph: FAQs
- paragraph:
  - button "What are compulsory and voluntary deductibles?"
- paragraph:
  - button "Is compulsory deductible fixed?"
- paragraph:
  - button "Can a lapsed car insurance policy be renewed?"
- paragraph: View More
- img "Book an Expert Call"
- img "Book an Expert Call"
- paragraph: Get All Your Insurance Questions Answered For
- paragraph: FREE
- button "Book an Expert Call"
- paragraph: No charges. No spam!
- paragraph: Manage All Your Policies In One Place
- list:
  - listitem: All policies, one app
  - listitem: Free claim service
  - listitem: All policies explained
  - listitem: Consult an expert
- button "Download Now":
  - link "Download Now":
    - /url: https://turtlemint.onelink.me/b9Hg/0hkazw9s
- heading "Car Insurance Companies Similar To National" [level=2]
- link "Bajaj Car Insurance Logo":
  - /url: https://www.turtlemintinsurance.com/car-insurance/bajaj-general/
  - img "Bajaj Car Insurance Logo"
- link "Cholamandalam Car Insurance Logo":
  - /url: https://www.turtlemintinsurance.com/car-insurance/cholamandalam/
  - img "Cholamandalam Car Insurance Logo"
- link "Generali Central Car Insurance Logo":
  - /url: https://www.turtlemintinsurance.com/car-insurance/generali-central/
  - img "Generali Central Car Insurance Logo"
- link "HDFC ERGO Car Insurance Logo":
  - /url: https://www.turtlemintinsurance.com/car-insurance/hdfc-ergo/
  - img "HDFC ERGO Car Insurance Logo"
- link "ICICI Lombard Car Insurance Logo":
  - /url: https://www.turtlemintinsurance.com/car-insurance/icici-lombard/
  - img "ICICI Lombard Car Insurance Logo"
- link "IFFCO Tokio Car Insurance Logo":
  - /url: https://www.turtlemintinsurance.com/car-insurance/iffco-tokio/
  - img "IFFCO Tokio Car Insurance Logo"
- paragraph: More Insurers
- contentinfo:
  - link "Turtlemint Insurance":
    - /url: https://www.turtlemintinsurance.com/
    - img "Turtlemint Insurance"
  - list:
    - listitem:
      - link "Twitter":
        - /url: https://twitter.com/helloturtlemint
    - listitem:
      - link "Instagram":
        - /url: https://www.instagram.com/turtlemint.insurance/
    - listitem:
      - link "Facebook":
        - /url: https://www.facebook.com/turtlemint.insurance/
    - listitem:
      - link "Linkedin":
        - /url: https://in.linkedin.com/company/turtlemint
    - listitem:
      - link "Youtube":
        - /url: https://www.youtube.com/c/InsuranceGyan
  - paragraph: Get Insured
  - paragraph:
    - link "Car Insurance":
      - /url: /car-insurance/
  - paragraph:
    - link:
      - /url: /two-wheeler-insurance
    - link "Bike Insurance":
      - /url: /bike-insurance/
  - paragraph:
    - link:
      - /url: /car-insurance
    - link "Health Insurance":
      - /url: /health-insurance/
  - paragraph:
    - link:
      - /url: /two-wheeler-insurance
    - link "Life Insurance":
      - /url: /life-insurance/
  - paragraph: Quick Links
  - paragraph:
    - link "About Us":
      - /url: /about-us/
  - paragraph:
    - link "Blog":
      - /url: /blog/
  - paragraph:
    - link "Claim":
      - /url: /raise-claim/
  - paragraph: Policy Cancellation & Refund
  - paragraph:
    - link "Careers":
      - /url: https://careers.turtlemint.com/jobs
  - paragraph:
    - link "PoSP Agreement":
      - /url: /service-agreement-cum-appointment-letter-with-posp/
  - paragraph:
    - link "Annual Returns":
      - /url: /annual-return/
  - paragraph:
    - link "Grievance Policy":
      - /url: /grievance-redressal/
  - paragraph:
    - link "CSR Policy":
      - /url: /corporate-social-responsibility-policy/
  - paragraph:
    - link "ISNP TAT":
      - /url: https://cdn.turtlemintinsurance.com/wp-content/uploads/ISNP-TAT-TIB.pdf
  - paragraph:
    - link "Branch List":
      - /url: https://cdn.turtlemintinsurance.com/wp-content/uploads/BranchList.pdf
  - paragraph: Contact
  - paragraph: "Registered & Corporate Office :"
  - paragraph: The ORB – Sahar, 4B, 1st Floor, A Wing, Marol Village, Andheri (East), Mumbai – 400099, Maharashtra, India
  - paragraph: For Customers
  - paragraph:
    - link "1800 267 6010":
      - /url: tel:18002676010
  - paragraph:
    - link "support@turtlemint.com":
      - /url: mailto:support@turtlemint.com
  - paragraph: For Partners
  - paragraph:
    - link "1800 266 0101":
      - /url: tel:18002660101
  - paragraph:
    - link "pospsupport@turtlemint.com":
      - /url: mailto:pospsupport@turtlemint.com
  - paragraph
  - paragraph: Turtlemint Insurance Broking Services Pvt Ltd
  - paragraph:
    - link "IRDAI License No. 487":
      - /url: /irda-license/
    - text: ", CIN: U66000MH2013PTC249565 Composite Broker"
  - paragraph: "Principal Officer: Vilas Gandre"
  - paragraph:
    - link "8828802996":
      - /url: tel:+918828802996
  - paragraph: "Secured by:"
  - paragraph
  - paragraph: Insurance is the subject matter of the solicitation. For more details on policy terms, conditions, exclusions, limitations, please refer/read policy brochure carefully before concluding sale.
  - separator
  - paragraph: ©2026 Turtlemint, All Rights Reserved.
  - paragraph:
    - link "Policy Statements":
      - /url: /privacy/
  - paragraph:
    - link "Terms & Conditions":
      - /url: /terms/
  - figure:
    - img "Turtlemint Logo"
  - paragraph:
    - text: Turtlemint Insurance is a part of the
    - mark:
      - strong: Turtlemint Fintech Solutions Ltd.
      - text: (
      - link "Turtlemint.com":
        - /url: https://www.turtlemint.com/
        - strong: Turtlemint.com
      - text: )
- img
- iframe
```

```
Error: page.waitForTimeout: Test ended.
```

# Test source

```ts
  19  |     readonly Errormsg: Locator;
  20  |     readonly back: Locator;
  21  |     readonly carInfotext: Locator;
  22  |     readonly QuoteWithoutCar: Locator;
  23  |     readonly CSR: Locator;
  24  |     readonly CashlessGarage: Locator;
  25  |     readonly Pune: Locator;
  26  |     readonly placeholderSearch: Locator;
  27  |     readonly GarageListNational: Locator;
  28  |     readonly GarageText: Locator;
  29  |     readonly Addons: Locator;
  30  |     readonly Customercare : Locator;
  31  |     readonly CustomercareNumber : Locator;
  32  | 
  33  | 
  34  | 
  35  |     constructor(page: Page) {
  36  |         this.page = page;
  37  | 
  38  |         this.carDrop = page.locator("//button[@aria-label='Car submenu']");
  39  |         this.carInsuranceOptions = this.page.locator(
  40  |             "xpath=//a[@href='/car-insurance/car-insurance-companies/']/following-sibling::button/following-sibling::ul//a/span"
  41  |         );
  42  |         this.CarList = this.page.locator(
  43  |             "xpath=//a[@href='/car-insurance/car-insurance-companies/']/parent::li/following-sibling::li/a/span"
  44  |         )
  45  |         this.Garage = this.page.locator(
  46  |             "xpath=//a[@href='/car-insurance/cashless-car-garages/']/following-sibling::button/following-sibling::ul//a/span"
  47  |         )
  48  |         this.CarInsurance = this.page.locator(
  49  |             "xpath=//a[@href='/car-insurance/car-insurance-companies/']"
  50  |         )
  51  |         this.Regnum = this.page.locator("//input[@id='regNumber']");
  52  |         this.GetQuotes = this.page.locator("//a[normalize-space()='Get Quotes']")
  53  |         this.Errormsg = this.page.locator("//p[text()='Enter valid registration number']");
  54  |         this.back = this.page.locator("//span[text()='Back']");
  55  |         this.carInfotext = this.page.locator("//h3[text()='Car registration information']")
  56  |         this.QuoteWithoutCar = this.page.locator("//a[@href='https://app.turtlemintinsurance.com/v2/car-insurance/car-profile/car-registration-info']");
  57  |         this.CSR = this.page.locator("#claim-settlement-ratio p");
  58  |         this.CashlessGarage = this.page.locator("//a[@title='National Car Insurance Cashless Garages']");
  59  |         this.Pune = this.page.locator("//a[@href='https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages/pune/']");
  60  |         this.GarageListNational = this.page.locator("//a[@href='https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages']");
  61  |         this.GarageText = this.page.locator("//h1[text()='National Cashless Garages List']");
  62  |         this.placeholderSearch = this.page.locator('//input[@placeholder="Search your city"]');
  63  |         this.Addons = this.page.locator("//div[@id='tmAccordion-add-ons']//h3");
  64  |         this.Customercare = this.page.locator("//h2[text()='National Customer Care']");
  65  |         this.CustomercareNumber = this.page.locator("//div[contains(@class,'contact-card-list')]//p");
  66  | 
  67  | 
  68  | 
  69  |     }
  70  | 
  71  |     async CarPage() {
  72  |         await TestUtil.click(this.carDrop, 'car dropdown clicked');
  73  |         const option = await this.carInsuranceOptions.allTextContents();
  74  |         console.log('Total insurnace: ', option.length);
  75  |         console.log('Options:', option);
  76  |         expect(option.length).toBe(10);
  77  |         const list = await this.CarList.allTextContents();
  78  |         console.log("List under car dropdown: ", list.length);
  79  |         console.log('Lists:', list)
  80  |         expect(list.length).toBe(8)
  81  | 
  82  |         const garage = await this.Garage.allTextContents();
  83  |         console.log("List under cashless garage: ", garage.length);
  84  |         console.log('Lists:', garage)
  85  |         expect(garage.length).toBe(9)
  86  | 
  87  |         await TestUtil.click(this.carDrop, 'car dropdown clicked')
  88  |         await this.CarInsurance.hover();
  89  |         await this.carInsuranceOptions.filter({ hasText: 'National Car Insurance' }).click();
  90  |         console.log('National insurnace Clicked');
  91  | 
  92  |         await TestUtil.fill(this.Regnum.nth(0), 'MH-01-KJ-1927', 'Invalid number entered');
  93  |         await TestUtil.click(this.GetQuotes, 'get Quotes clicked');
  94  |         expect(this.Errormsg).toHaveText('Enter valid registration number');
  95  |         await TestUtil.fill(this.Regnum.nth(0), 'MH12UA7577', 'Entred valid Registration number');
  96  |         await TestUtil.click(this.GetQuotes, 'Get Quotes Clikced');
  97  |         expect(this.carInfotext).toBeVisible();
  98  |         await TestUtil.click(this.back, 'Back clicked');
  99  |         expect(this.QuoteWithoutCar.nth(0)).toBeVisible();
  100 |         expect(this.CSR.nth(0)).toHaveText('86%');
  101 |         console.log("National CSR : ", await this.CSR.nth(0).allTextContents());
  102 |         expect(this.CSR.nth(2)).toHaveText('94.67%');
  103 |         console.log("Industry Average CSR: ", await this.CSR.nth(2).allTextContents());
  104 | 
  105 |         //cashless Garage
  106 |         await TestUtil.click(this.CashlessGarage, 'Cashless garage Clicked')
  107 |         expect(this.GarageListNational).toBeVisible();
  108 |         expect(this.placeholderSearch).toBeVisible();
  109 |         await TestUtil.click(this.GarageListNational,'Check cashless garages list clicekd');
  110 |         await this.page.waitForTimeout(2000);
  111 |         expect(this.GarageText).toHaveText('National Cashless Garages List');
  112 |         await this.page.goBack();
  113 |         await this.page.waitForTimeout(2000);
  114 |         await TestUtil.click(this.Pune.nth(1), "Pune Clicked in cashless garage");
  115 |         await this.page.waitForTimeout(2000);
  116 |         await this.page.goBack();
  117 | 
  118 |         //addons
> 119 |         await this.page.waitForTimeout(2000);
      |                         ^ Error: page.waitForTimeout: Test ended.
  120 |         const add = await this.Addons.allTextContents();
  121 |         console.log(" Add-Ons: ", add);
  122 |         expect(add.length).toBe(5);
  123 | 
  124 |         ///Customer Care
  125 |         await this.Customercare.scrollIntoViewIfNeeded();
  126 |         await this.page.waitForTimeout(2000);
  127 |         expect (this.CustomercareNumber.nth(1)).toHaveText('1800 3450 330');
  128 |         console.log("Customer Care Number: ",await this.CustomercareNumber.nth(1).allTextContents());
  129 |         expect (this.CustomercareNumber.nth(3)).toHaveText('customer.support@nic.co.in');
  130 |         console.log("Email ID: ", await this.CustomercareNumber.nth(3).allTextContents());
  131 | 
  132 | 
  133 | 
  134 | 
  135 | 
  136 | 
  137 | 
  138 |     }
  139 | 
  140 | }
```