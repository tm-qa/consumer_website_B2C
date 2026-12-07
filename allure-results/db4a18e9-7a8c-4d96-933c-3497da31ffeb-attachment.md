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

Locator: locator('#claim-settlement-ratio p')
Expected: "86%"
Error: strict mode violation: locator('#claim-settlement-ratio p') resolved to 5 elements:
    1) <p class="settlement-ratio-value has-turtlemint-child-tm-x-large-font-size">86%</p> aka getByText('86%', { exact: true })
    2) <p class="settlement-ratio-title has-turtlemint-child-tm-x-large-font-size">National</p> aka locator('#claim-settlement-ratio').getByText('National', { exact: true })
    3) <p class="settlement-ratio-value has-turtlemint-child-tm-x-large-font-size">94.67%</p> aka getByText('94.67%', { exact: true })
    4) <p class="settlement-ratio-title has-turtlemint-child-tm-x-large-font-size">Industry Average</p> aka getByText('Industry Average', { exact: true })
    5) <p>Car claim settlement ratio is the percentage of c…</p> aka getByText('Car claim settlement ratio is')

Call log:
  - Expect "toHaveText" locator('#claim-settlement-ratio p') with timeout 5000ms
  - waiting for locator('#claim-settlement-ratio p')

```

# Page snapshot

```yaml
- generic [active] [ref=f13e1]:
  - generic [ref=f13e2]:
    - banner [ref=f13e3]:
      - generic [ref=f13e5]:
        - link [ref=f13e7] [cursor=pointer]:
          - /url: https://www.turtlemintinsurance.com/
          - img "Turtlemint Insurance" [ref=f13e8]
        - generic [ref=f13e9]:
          - navigation "Primary Header Menu" [ref=f13e11]:
            - list "Primary Header Menu" [ref=f13e12]:
              - listitem [ref=f13e13]:
                - link "Car" [ref=f13e14] [cursor=pointer]:
                  - /url: /car-insurance/
                - button "Car submenu" [ref=f13e15] [cursor=pointer]
              - listitem [ref=f13e17]:
                - link "Bike" [ref=f13e18] [cursor=pointer]:
                  - /url: /bike-insurance/
                - button "Bike submenu" [ref=f13e19] [cursor=pointer]
              - listitem [ref=f13e21]:
                - link "Health" [ref=f13e22] [cursor=pointer]:
                  - /url: /health-insurance/
                - button "Health submenu" [ref=f13e23] [cursor=pointer]
              - listitem [ref=f13e25]:
                - link "Life" [ref=f13e26] [cursor=pointer]:
                  - /url: /life-insurance/
                - button "Life submenu" [ref=f13e27] [cursor=pointer]
          - navigation "Header Mobile Bottom" [ref=f13e30]:
            - list "Header Mobile Bottom" [ref=f13e31]:
              - listitem [ref=f13e32]:
                - link "Raise A Claim" [ref=f13e33] [cursor=pointer]:
                  - /url: /raise-claim/
            - link "Become A PoSP With Us" [ref=f13e36] [cursor=pointer]:
              - /url: https://turtlemintpro.onelink.me/vFlk/1aae1fe7
    - generic [ref=f13e38]:
      - generic [ref=f13e41]:
        - link "Home" [ref=f13e43] [cursor=pointer]:
          - /url: https://www.turtlemintinsurance.com
        - text: ">"
        - link "Car Insurance" [ref=f13e45] [cursor=pointer]:
          - /url: https://www.turtlemintinsurance.com/car-insurance/
        - text: ">"
        - link "Car Insurance Companies" [ref=f13e47] [cursor=pointer]:
          - /url: https://www.turtlemintinsurance.com/car-insurance/car-insurance-companies/
        - text: "> National Car Insurance"
      - generic [ref=f13e48]:
        - generic [ref=f13e49]:
          - img "National Car Insurance Logo" [ref=f13e50]
          - heading "National Car Insurance" [level=1] [ref=f13e51]
          - generic [ref=f13e52]:
            - paragraph [ref=f13e53]:
              - link "Third Party Car Insurance" [ref=f13e54] [cursor=pointer]:
                - /url: /car-insurance/third-party-car-insurance/
            - generic [ref=f13e55]: ","
            - paragraph [ref=f13e56]:
              - link "Comprehensive Car Insurance" [ref=f13e57] [cursor=pointer]:
                - /url: /car-insurance/comprehensive-car-insurance/
            - generic [ref=f13e58]: ","
            - paragraph [ref=f13e59]:
              - link "Own Damage Car Insurance" [ref=f13e60] [cursor=pointer]:
                - /url: /car-insurance/articles/standalone-own-damage-insurance/
          - generic [ref=f13e63]:
            - generic [ref=f13e67]:
              - textbox "Car Number (MH01MK8282)" [ref=f13e68]: MH12UA7577
              - button "Get Quotes" [ref=f13e69]:
                - generic "National Car Insurance Quotes" [ref=f13e70] [cursor=pointer]: Get Quotes
            - link "Get Quotes Without Car Number" [ref=f13e72] [cursor=pointer]:
              - /url: https://app.turtlemintinsurance.com/v2/car-insurance/car-profile/car-registration-info
        - generic [ref=f13e75]:
          - generic [ref=f13e76]:
            - paragraph [ref=f13e78]: Year of Inception
            - paragraph [ref=f13e79]: "1906"
          - generic [ref=f13e80]:
            - paragraph [ref=f13e82]: No. of Branches
            - paragraph [ref=f13e83]: 2,000+
          - generic [ref=f13e84]:
            - paragraph [ref=f13e86]: Cashless Garages
            - paragraph [ref=f13e87]: 3,100+
    - navigation [ref=f13e92]:
      - list [ref=f13e93]:
        - listitem [ref=f13e94]:
          - link "National" [ref=f13e95] [cursor=pointer]:
            - /url: "#top"
        - listitem [ref=f13e96]:
          - link "Plans" [ref=f13e97] [cursor=pointer]:
            - /url: "#plans"
        - listitem [ref=f13e98]:
          - link "Premium Calculator" [ref=f13e99] [cursor=pointer]:
            - /url: "#premium-calculator"
        - listitem [ref=f13e100]:
          - link "Features" [ref=f13e101] [cursor=pointer]:
            - /url: "#features"
        - listitem [ref=f13e102]:
          - link "Exclusions" [ref=f13e103] [cursor=pointer]:
            - /url: "#exclusions"
        - listitem [ref=f13e104]:
          - link "Renewal" [ref=f13e105] [cursor=pointer]:
            - /url: "#renewal"
        - listitem [ref=f13e106]:
          - link "Claims" [ref=f13e107] [cursor=pointer]:
            - /url: "#claims"
        - listitem [ref=f13e108]:
          - link "Customer Care" [ref=f13e109] [cursor=pointer]:
            - /url: "#customer-care"
        - listitem [ref=f13e110]:
          - link "Cashless Garages" [ref=f13e111] [cursor=pointer]:
            - /url: "#nh-search-box"
        - listitem [ref=f13e112]:
          - generic [ref=f13e113] [cursor=pointer]: More
    - generic [ref=f13e119]:
      - heading "About National Car Insurance" [level=2] [ref=f13e120]
      - generic [ref=f13e121]: National Insurance is a public sector general insurance company which is wholly owned by the Government of India. The company was first established in the year 1906 in Kolkata was nationalised in the year 1972. Due to its history, the company is trusted and very popular among individuals looking to buy general insurance policies. The company not only offers general insurance solutions in India but in Nepal as well.
      - paragraph [ref=f13e123]:
        - generic "Read More About National Car Insurance" [ref=f13e124] [cursor=pointer]: Read More
    - generic [ref=f13e128]:
      - generic [ref=f13e129]:
        - generic [ref=f13e130]:
          - heading "National Claim Settlement Ratio" [level=2] [ref=f13e131]
          - generic [ref=f13e132]:
            - generic [ref=f13e133]:
              - paragraph [ref=f13e134]: 86%
              - paragraph [ref=f13e135]: National
            - generic [ref=f13e136]:
              - paragraph [ref=f13e137]: 94.67%
              - paragraph [ref=f13e138]: Industry Average
          - paragraph [ref=f13e140]: Car claim settlement ratio is the percentage of claims settled against the total claims received by the insurance company in a given fiscal year. National has a claim settlement ratio of 86%, as compared to the industry average of 94.67%.
        - generic [ref=f13e141]:
          - heading "National Car Insurance Plans Overview" [level=2] [ref=f13e142]
          - paragraph [ref=f13e144]: "National car insurance offers 2 car insurance plans. The premium of these plans starts from Rs. 1994/yr. Details of the comprehensive coverage provided by the following 2 National car insurance plans are listed below:"
          - generic [ref=f13e145]:
            - generic [ref=f13e147]:
              - generic [ref=f13e148]:
                - link "Comprehensive" [ref=f13e149] [cursor=pointer]:
                  - /url: https://www.turtlemintinsurance.com/car-insurance/national/comprehensive/
                - paragraph [ref=f13e151]: Starting Premium- ₹ 2,757/yr
              - generic [ref=f13e152]:
                - paragraph
                - paragraph [ref=f13e153]: There are types of National Comprehensive plans
                - list [ref=f13e154]:
                  - listitem [ref=f13e155]:
                    - strong [ref=f13e156]: Comprehensive plans-
                    - text: comprehensive plans are called package car insurance policies. Under these policies, coverage is allowed for third party liability as well as the damages suffered by the car. If the car is damaged and needs repairs or if it is stolen, the comprehensive policy would cover the damages and pay a claim. Personal accident cover is also available under comprehensive policies.
                - paragraph
              - paragraph [ref=f13e157]:
                - generic "Read More About Comprehensive" [ref=f13e158] [cursor=pointer]: Read More
              - button [ref=f13e161]:
                - link "Buy Now" [ref=f13e162] [cursor=pointer]:
                  - /url: https://app.turtlemintinsurance.com/v2/car-insurance/car-profile/car-registration-info?_gl=1*7bi1bc*_ga*MjEzOTc5NzU4LjE3MDI1NTM5ODI.*_ga_RKQFLJSGZQ*MTcwMjU1Mzk4Mi4xLjEuMTcwMjU1NDM2OS42MC4wLjA
            - generic [ref=f13e164]:
              - generic [ref=f13e165]:
                - link "Third Party" [ref=f13e166] [cursor=pointer]:
                  - /url: https://www.turtlemintinsurance.com/car-insurance/national/third-party/
                - paragraph [ref=f13e168]: Starting Premium- ₹ 1,994/yr
              - generic [ref=f13e169]:
                - paragraph
                - paragraph [ref=f13e170]: There are types of National Third Party plans
                - list [ref=f13e171]:
                  - listitem [ref=f13e172]:
                    - strong [ref=f13e173]: Third-party liability plans-
                    - text: these plans are mandatorily required on all cars as per the directives of the Motor Vehicles Act, 1988. A third-party liability policy covers third-party liability which incurs when you physically hurt an individual or damage someone else’s property. Third-party plans might also have a personal accident cover which covers the owner/driver of the car against accidental deaths and disablements.
                - paragraph
              - paragraph [ref=f13e174]:
                - generic "Read More About Third Party" [ref=f13e175] [cursor=pointer]: Read More
              - button [ref=f13e178]:
                - link "Buy Now" [ref=f13e179] [cursor=pointer]:
                  - /url: https://app.turtlemintinsurance.com/v2/car-insurance/car-profile/car-registration-info?_gl=1*7bi1bc*_ga*MjEzOTc5NzU4LjE3MDI1NTM5ODI.*_ga_RKQFLJSGZQ*MTcwMjU1Mzk4Mi4xLjEuMTcwMjU1NDM2OS42MC4wLjA
        - generic [ref=f13e182]:
          - generic [ref=f13e184]:
            - heading "National Premium Calculator" [level=2] [ref=f13e185]
            - paragraph [ref=f13e187]: Use our National car insurance premium calculator to estimate National car insurance premium for your car within 30 seconds
          - generic [ref=f13e193]:
            - generic [ref=f13e197]:
              - textbox "Car Number (MH01MK8282)" [ref=f13e198]
              - button "Check Premium" [ref=f13e199]:
                - generic "National Car Insurance Quotes" [ref=f13e200] [cursor=pointer]: Check Premium
            - link "Get Quotes Without Car Number" [ref=f13e202] [cursor=pointer]:
              - /url: https://app.turtlemintinsurance.com/v2/car-insurance/car-profile/car-registration-info
        - generic [ref=f13e206]:
          - heading "National Cashless Garages" [level=2] [ref=f13e207]
          - paragraph [ref=f13e209]: "National has a network of 233 cashless garages across India. To find the nearest National authorised cashless garage, enter your location below:"
          - paragraph [ref=f13e212]:
            - generic [ref=f13e213]: Search City
            - generic [ref=f13e214]:
              - textbox "Search your city" [ref=f13e215]
              - generic [ref=f13e216] [cursor=pointer]
          - generic [ref=f13e218]:
            - link [ref=f13e219] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages/delhi/
              - generic "National Cashless Garages In Delhi" [ref=f13e220]
              - paragraph [ref=f13e222]: Delhi
            - link [ref=f13e223] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages/mumbai/
              - generic "National Cashless Garages In Mumbai" [ref=f13e224]
              - paragraph [ref=f13e226]: Mumbai
            - link [ref=f13e227] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages/pune/
              - generic "National Cashless Garages In Pune" [ref=f13e228]
              - paragraph [ref=f13e230]: Pune
            - link [ref=f13e231] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages/kolkata/
              - generic "National Cashless Garages In Kolkata" [ref=f13e232]
              - paragraph [ref=f13e234]: Kolkata
          - paragraph [ref=f13e236]:
            - link "Check National Cashless Garages List" [ref=f13e237] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages
        - generic [ref=f13e243]:
          - heading "Add-ons Available Under National Car Insurance Plans" [level=2] [ref=f13e244]
          - paragraph [ref=f13e246]: "Add-ons are additional coverage benefits which can be chosen voluntarily by paying an additional premium. Add-ons help increase the scope of coverage of the Car insurance policy. National Car insurance plans offer the following types of add-ons with the comprehensive policy:"
          - generic [ref=f13e247]:
            - generic [ref=f13e248]:
              - paragraph [ref=f13e249]:
                - button [expanded] [ref=f13e250] [cursor=pointer]:
                  - heading "Nil depreciation" [level=3] [ref=f13e251]
              - generic "Nil depreciation" [ref=f13e252]: Nil depreciation which removes the effect of depreciation applicable on the car’s parts in case of a claim
            - paragraph [ref=f13e256]:
              - button [expanded] [ref=f13e257] [cursor=pointer]:
                - heading "Nil depreciation plus" [level=3] [ref=f13e258]
            - paragraph [ref=f13e260]:
              - button [expanded] [ref=f13e261] [cursor=pointer]:
                - heading "Invoice protect" [level=3] [ref=f13e262]
          - paragraph [ref=f13e264]:
            - generic "View More National Car Insurance Add-ons" [ref=f13e265] [cursor=pointer]: View More
        - generic [ref=f13e270]:
          - heading "Features Of National Car Insurance Plans" [level=2] [ref=f13e271]
          - generic [ref=f13e272]:
            - paragraph [ref=f13e273]: Car insurance policies offered by National Insurance come with a lot of features and benefits which include the following
            - list [ref=f13e274]:
              - listitem [ref=f13e275]: There is a range of policies to choose from. The company, therefore, offers a readymade car insurance plan to all types of customers.
              - listitem [ref=f13e276]: The company has a tie-up with a large number of garages across India to facilitate easy cashless claim settlement.
              - listitem [ref=f13e277]: The company enjoys the trust of individuals and its car insurance plans are quite popular.
              - listitem [ref=f13e278]: The car insurance plans are affordably priced so that individuals can easily pay the premiums.
            - paragraph [ref=f13e279]: "Coverage under National Insurance car insurance policies:"
            - list [ref=f13e280]:
              - listitem [ref=f13e281]: Liability suffered if an individual is physically injured or wounded by the car
              - listitem [ref=f13e282]: Liability suffered if an individual is killed by the car
              - listitem [ref=f13e283]: Liability suffered if the car damages any individual’s property
              - listitem [ref=f13e284]: Accidental deaths or disablements wherein a lump sum benefit is paid. Sum insured for persona accident cover is INR 15 lakhs
            - paragraph [ref=f13e285]: Comprehensive policies, on the other hand, cover the following instances
            - list [ref=f13e286]:
              - listitem [ref=f13e287]: Natural disasters like earthquakes, floods, landslides, subsidence, rockslides, typhoon, storm, lightning, etc.
              - listitem [ref=f13e288]: Man-made disasters like riots, malicious acts, terrorist acts, strikes, theft, fire, explosion or implosion, etc.
              - listitem [ref=f13e289]: Damages suffered when the car is being transported from one place to another through water, air, road or rail
          - paragraph [ref=f13e291]:
            - generic "Read More National Car Insurance Features" [ref=f13e292] [cursor=pointer]: Read More
        - generic [ref=f13e297]:
          - heading "Exclusions Under National Car Insurance Plans" [level=2] [ref=f13e298]
          - generic [ref=f13e299]:
            - paragraph [ref=f13e300]: Though car insurance policies offered by National Insurance Company offers a range of coverage benefits, there are some instances which are not covered under the plan. These instances are called exclusions and the common policy exclusions include the following
            - list [ref=f13e301]:
              - listitem [ref=f13e302]: Depreciation and normal wear and tear of the car
              - listitem [ref=f13e303]: Damages suffered when driving under the influence, without a valid license and outside the borders of India
              - listitem [ref=f13e304]: If the car is used in violation of its limitations of use, the subsequent losses would not be covered
              - listitem [ref=f13e305]: Consequential losses are not covered
              - listitem [ref=f13e306]: The loss suffered due to war or war-like situations
              - listitem [ref=f13e307]: Claims because of contractual liability
          - paragraph [ref=f13e309]:
            - generic "Read More National Car Insurance Exclusions" [ref=f13e310] [cursor=pointer]: Read More
        - generic [ref=f13e316]:
          - heading "How To Raise A Claim Under National Car Insurance" [level=2] [ref=f13e317]
          - generic [ref=f13e318]:
            - list [ref=f13e319]:
              - listitem [ref=f13e320]:
                - strong [ref=f13e321]: If there is a third party claim
            - paragraph [ref=f13e322]: "If you have harmed a third party or damaged someone’s property, the claim process would be as follows:"
            - list [ref=f13e323]:
              - listitem [ref=f13e324]: Inform the insurance company immediately after a claim
              - listitem [ref=f13e325]: File an FIR with the local police authority
              - listitem [ref=f13e326]: The claim would be handled by the motor accidents tribunal
              - listitem [ref=f13e327]: The tribunal would rule the liability that you have incurred for the damages caused
              - listitem [ref=f13e328]:
                - text: The liability would then be paid by the insurance company and the claim would be settled
                - list [ref=f13e329]:
                  - listitem [ref=f13e330]:
                    - strong [ref=f13e331]: If your own car is damaged
            - paragraph [ref=f13e332]: If your car itself suffers damages, it is called own damage claim. In that case, the steps are as follows
            - list [ref=f13e333]:
              - listitem [ref=f13e334]: Inform the insurance company immediately. When you do so the company would mention the nearest tied-up garages where you should take your car. If the car is taken to a non-preferred garage, the claim is settled on reimbursement. You are required to bear the charges and the charges are then reimbursed by the insurer.
              - listitem [ref=f13e335]: Once the car is in a preferred garage, the insurer’s surveyor would visit and assess the damages and prepare a report
              - listitem [ref=f13e336]: The insurance company approves the claim based on the surveyor’s report
              - listitem [ref=f13e337]: The repairs are then done on the car
              - listitem [ref=f13e338]:
                - text: Once the repairs are complete, the insurance company settles the garage bill. You have to pay any excess cost to take delivery of the car.
                - list [ref=f13e339]:
                  - listitem [ref=f13e340]:
                    - strong [ref=f13e341]: If the car is stolen
            - paragraph [ref=f13e342]: In case you lose your car to theft, the following steps would have to be taken
            - list [ref=f13e343]:
              - listitem [ref=f13e344]: Inform the insurance company immediately
              - listitem [ref=f13e345]: Inform the police and file an FIR
              - listitem [ref=f13e346]: The police would try to trace your car and if they are unsuccessful, they would issue a non-traceable certificate
              - listitem [ref=f13e347]: Present this certificate and the insurance company would settle your claim.
            - paragraph [ref=f13e348]: Another alternative for getting your car insurance claim settlements is through Turtlemint. Turtlemint offers you easy assistance in getting your claim settled at the earliest possible time. All you have to do is inform Turtlemint at their toll-free number 1800 266 0101 or at their email id claims@turtlemint.com. Once Turtlemint’s claim team is notified of the claim they would take the necessary steps to get your claim settled and you would be spared the hassles.
          - paragraph [ref=f13e350]:
            - generic "Read More About Claim Process Of National Car Insurance" [ref=f13e351] [cursor=pointer]: Read More
        - generic [ref=f13e357]:
          - heading "Documents Required For Claims" [level=2] [ref=f13e358]
          - generic [ref=f13e359]:
            - generic [ref=f13e360]:
              - paragraph [ref=f13e361]: When you raise a claim for your car insurance policy, various documents are required. These include the following
              - list [ref=f13e362]:
                - listitem [ref=f13e363]: Claim form
                - listitem [ref=f13e364]: Copy of RC book of the car
                - listitem [ref=f13e365]: Copy of PUC certificate
                - listitem [ref=f13e366]: Copy of your driving license
                - listitem [ref=f13e367]: Your KYC documents
                - listitem [ref=f13e368]: Police FIR for third party and theft claims
            - paragraph [ref=f13e370]:
              - generic "Check The List Of Documents Required To Raise A National Car Insurance Claim" [ref=f13e371] [cursor=pointer]: Read More
        - generic [ref=f13e375]:
          - heading "National Customer Care" [level=2] [ref=f13e376]
          - generic [ref=f13e377]:
            - generic [ref=f13e378]:
              - paragraph [ref=f13e380]: Customer Care Number
              - paragraph [ref=f13e381]:
                - link "1800 3450 330" [ref=f13e382] [cursor=pointer]:
                  - /url: tel:18003450330
            - generic [ref=f13e383]:
              - paragraph [ref=f13e385]: Email ID
              - paragraph [ref=f13e386]:
                - link "customer.support@nic.co.in" [ref=f13e387] [cursor=pointer]:
                  - /url: mailto:customer.support@nic.co.in
        - generic [ref=f13e391]:
          - heading "National Car Insurance Renewal Process" [level=2] [ref=f13e392]
          - generic [ref=f13e393]:
            - paragraph [ref=f13e394]: If you are an existing customer of National Insurance Company and want to renew its car’s insurance policy you can do so online. The process is simple and includes the following steps
            - list [ref=f13e395]:
              - listitem [ref=f13e396]: Visit the company’s website at https://nationalinsurance.nic.co.in/en/ and choose ‘Motor’ under the tab ‘Products’
              - listitem [ref=f13e397]: A new page would open where, at the bottom, you have the option to renew the policy online. Click on ‘Renew Existing Policy’ and a new tab would open
              - listitem [ref=f13e398]: You would have to enter your policy number and a Captcha code shown on the screen and select ‘Renew policy’
              - listitem [ref=f13e399]: You would be able to check your existing policy details and the terms of renewal
              - listitem [ref=f13e400]: Pay the renewal premium online and your policy would be renewed
            - paragraph [ref=f13e401]: Turtlemint also offers you an easy solution for renewing your National Insurance car insurance policy. Through Turtlemint’s you can, in fact, renew your policy after assessing other available car insurance plans in the market. You can, therefore, get a policy which has the best coverage benefits and comes at a reasonable premium.
            - paragraph [ref=f13e402]: To renew your policy through Turtlemint, the following steps would have to be taken
            - list [ref=f13e403]:
              - listitem [ref=f13e404]: Visit www.turtlemintinsurance.com and choose ‘Car’
              - listitem [ref=f13e405]: Enter the registration number of your car along with its make, model and variant, registration year and other relevant details
              - listitem [ref=f13e406]: You would also have to provide the details of your existing policy and whether or not there have been claims in the last year
              - listitem [ref=f13e407]: You can then provide your contact details for personalised assistance in renewing your car insurance policy
              - listitem [ref=f13e408]: Thereafter Turtlemint would give you the quotes of different car insurance policies offered by leading insurance companies.
              - listitem [ref=f13e409]: Choose the best policy as per your coverage requirements and premium affordability
              - listitem [ref=f13e410]: Pay the premium online and the policy would be renewed instantly.
          - paragraph [ref=f13e412]:
            - generic "Read More Renewal National Car Insurance" [ref=f13e413] [cursor=pointer]: Read More
        - generic [ref=f13e419]:
          - paragraph [ref=f13e420]: Latest Articles On National
          - generic [ref=f13e422]:
            - link "Violating Traffic Rules? You might end up Paying a Higher Motor Insurance premium Violating Traffic Rules? You might end up Paying a Higher Motor Insurance premium The Insurance Regulatory and Development Authority of India (IRDAI) continuously makes changes in insurance plans to make them relevant to the changing dynamics of the market. Recently, with respect... Sidharth Hampanavar | Feb 22, 2021" [ref=f13e424] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/articles/violating-traffic-rules-you-might-end-up-paying-a-higher-motor-insurance-premium/
              - img "Violating Traffic Rules? You might end up Paying a Higher Motor Insurance premium" [ref=f13e426]
              - paragraph [ref=f13e427]: Violating Traffic Rules? You might end up Paying a Higher Motor Insurance premium
              - paragraph [ref=f13e428]: The Insurance Regulatory and Development Authority of India (IRDAI) continuously makes changes in insurance plans to make them relevant to the changing dynamics of the market. Recently, with respect...
              - generic [ref=f13e429]:
                - paragraph [ref=f13e430]: Sidharth Hampanavar
                - generic [ref=f13e431]: "|"
                - paragraph [ref=f13e432]: Feb 22, 2021
            - link "Now PUC Certificate is a must for Motor Insurance renewals Now PUC Certificate is a must for Motor Insurance renewals Pollution has been a grave concern all over the world and especially in the National Capital Region (NCR), the problem is quite intense. The levels of air pollution in the NCR have been so high that... Rupanjali Mitra Basu | Sep 14, 2020" [ref=f13e434] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/articles/now-puc-certificate-is-a-must-for-motor-insurance-renewals/
              - img "Now PUC Certificate is a must for Motor Insurance renewals" [ref=f13e436]
              - paragraph [ref=f13e437]: Now PUC Certificate is a must for Motor Insurance renewals
              - paragraph [ref=f13e438]: Pollution has been a grave concern all over the world and especially in the National Capital Region (NCR), the problem is quite intense. The levels of air pollution in the NCR have been so high that...
              - generic [ref=f13e439]:
                - paragraph [ref=f13e440]: Rupanjali Mitra Basu
                - generic [ref=f13e441]: "|"
                - paragraph [ref=f13e442]: Sep 14, 2020
            - link "Check Vehicle Insurance Status Online Check Vehicle Insurance Status Online Vehicle insurance which is also known as motor insurance is insurance for two-wheelers, cars and commercial vehicle. The main objective of these insurance plans is to provide protection against... Rupanjali Mitra Basu | Oct 16, 2019" [ref=f13e444] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/articles/check-vehicle-insurance-status-online/
              - img "Check Vehicle Insurance Status Online" [ref=f13e446]
              - paragraph [ref=f13e447]: Check Vehicle Insurance Status Online
              - paragraph [ref=f13e448]: Vehicle insurance which is also known as motor insurance is insurance for two-wheelers, cars and commercial vehicle. The main objective of these insurance plans is to provide protection against...
              - generic [ref=f13e449]:
                - paragraph [ref=f13e450]: Rupanjali Mitra Basu
                - generic [ref=f13e451]: "|"
                - paragraph [ref=f13e452]: Oct 16, 2019
          - paragraph [ref=f13e454]:
            - link "View All Articles" [ref=f13e455] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/?s=National&category_name=car-insurance
        - generic [ref=f13e461]:
          - paragraph [ref=f13e462]: FAQs
          - generic [ref=f13e463]:
            - paragraph [ref=f13e465]:
              - button "What are compulsory and voluntary deductibles?" [ref=f13e466] [cursor=pointer]
            - paragraph [ref=f13e468]:
              - button "Is compulsory deductible fixed?" [ref=f13e469] [cursor=pointer]
            - paragraph [ref=f13e471]:
              - button "Can a lapsed car insurance policy be renewed?" [ref=f13e472] [cursor=pointer]
          - paragraph [ref=f13e474]:
            - generic "View More National FAQs" [ref=f13e475] [cursor=pointer]: View More
      - generic [ref=f13e478]:
        - generic [ref=f13e479]:
          - img "Book an Expert Call" [ref=f13e480]
          - img "Book an Expert Call" [ref=f13e481]
          - generic [ref=f13e482]:
            - paragraph [ref=f13e483]: Get All Your Insurance Questions Answered For
            - paragraph [ref=f13e484]: FREE
            - button "Book an Expert Call" [ref=f13e485]
            - paragraph [ref=f13e487]: No charges. No spam!
        - generic [ref=f13e491]:
          - paragraph [ref=f13e492]: Manage All Your Policies In One Place
          - list [ref=f13e493]:
            - listitem [ref=f13e494]: All policies, one app
            - listitem [ref=f13e495]: Free claim service
            - listitem [ref=f13e496]: All policies explained
            - listitem [ref=f13e497]: Consult an expert
          - button [ref=f13e498]:
            - link "Download Now" [ref=f13e499] [cursor=pointer]:
              - /url: https://turtlemint.onelink.me/b9Hg/0hkazw9s
        - generic [ref=f13e502]:
          - heading "Car Insurance Companies Similar To National" [level=2] [ref=f13e503]
          - generic [ref=f13e504]:
            - link [ref=f13e507] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/bajaj-general/
              - img "Bajaj Car Insurance Logo" [ref=f13e508]
            - link [ref=f13e511] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/cholamandalam/
              - img "Cholamandalam Car Insurance Logo" [ref=f13e512]
            - link [ref=f13e515] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/generali-central/
              - img "Generali Central Car Insurance Logo" [ref=f13e516]
            - link [ref=f13e519] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/hdfc-ergo/
              - img "HDFC ERGO Car Insurance Logo" [ref=f13e520]
            - link [ref=f13e523] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/icici-lombard/
              - img "ICICI Lombard Car Insurance Logo" [ref=f13e524]
            - link [ref=f13e527] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/iffco-tokio/
              - img "IFFCO Tokio Car Insurance Logo" [ref=f13e528]
          - paragraph [ref=f13e530]:
            - generic "View More Car Insurance Companies" [ref=f13e531] [cursor=pointer]: More Insurers
    - contentinfo [ref=f13e534]:
      - generic [ref=f13e536]:
        - generic [ref=f13e537]:
          - generic [ref=f13e538]:
            - link [ref=f13e540] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/
              - img "Turtlemint Insurance" [ref=f13e541]
            - list [ref=f13e542]:
              - listitem [ref=f13e543]:
                - link "Twitter" [ref=f13e544] [cursor=pointer]:
                  - /url: https://twitter.com/helloturtlemint
              - listitem [ref=f13e546]:
                - link "Instagram" [ref=f13e547] [cursor=pointer]:
                  - /url: https://www.instagram.com/turtlemint.insurance/
              - listitem [ref=f13e549]:
                - link "Facebook" [ref=f13e550] [cursor=pointer]:
                  - /url: https://www.facebook.com/turtlemint.insurance/
              - listitem [ref=f13e552]:
                - link "Linkedin" [ref=f13e553] [cursor=pointer]:
                  - /url: https://in.linkedin.com/company/turtlemint
              - listitem [ref=f13e555]:
                - link "Youtube" [ref=f13e556] [cursor=pointer]:
                  - /url: https://www.youtube.com/c/InsuranceGyan
          - generic [ref=f13e558]:
            - paragraph [ref=f13e559]: Get Insured
            - generic [ref=f13e560]:
              - paragraph [ref=f13e561]:
                - link "Car Insurance" [ref=f13e562] [cursor=pointer]:
                  - /url: /car-insurance/
              - paragraph [ref=f13e563]:
                - link:
                  - /url: /two-wheeler-insurance
                - link "Bike Insurance" [ref=f13e564] [cursor=pointer]:
                  - /url: /bike-insurance/
              - paragraph [ref=f13e565]:
                - link:
                  - /url: /car-insurance
                - link "Health Insurance" [ref=f13e566] [cursor=pointer]:
                  - /url: /health-insurance/
              - paragraph [ref=f13e567]:
                - link:
                  - /url: /two-wheeler-insurance
                - link "Life Insurance" [ref=f13e568] [cursor=pointer]:
                  - /url: /life-insurance/
          - generic [ref=f13e569]:
            - paragraph [ref=f13e570]: Quick Links
            - generic [ref=f13e571]:
              - paragraph [ref=f13e572]:
                - link "About Us" [ref=f13e573] [cursor=pointer]:
                  - /url: /about-us/
              - paragraph [ref=f13e574]:
                - link "Blog" [ref=f13e575] [cursor=pointer]:
                  - /url: /blog/
              - paragraph [ref=f13e576]:
                - link "Claim" [ref=f13e577] [cursor=pointer]:
                  - /url: /raise-claim/
              - paragraph [ref=f13e578]: Policy Cancellation & Refund
              - paragraph [ref=f13e579]:
                - link "Careers" [ref=f13e580] [cursor=pointer]:
                  - /url: https://careers.turtlemint.com/jobs
              - paragraph [ref=f13e581]:
                - link "PoSP Agreement" [ref=f13e582] [cursor=pointer]:
                  - /url: /service-agreement-cum-appointment-letter-with-posp/
              - paragraph [ref=f13e583]:
                - link "Annual Returns" [ref=f13e584] [cursor=pointer]:
                  - /url: /annual-return/
              - paragraph [ref=f13e585]:
                - link "Grievance Policy" [ref=f13e586] [cursor=pointer]:
                  - /url: /grievance-redressal/
              - paragraph [ref=f13e587]:
                - link "CSR Policy" [ref=f13e588] [cursor=pointer]:
                  - /url: /corporate-social-responsibility-policy/
              - paragraph [ref=f13e589]:
                - link "ISNP TAT" [ref=f13e590] [cursor=pointer]:
                  - /url: https://cdn.turtlemintinsurance.com/wp-content/uploads/ISNP-TAT-TIB.pdf
              - paragraph [ref=f13e591]:
                - link "Branch List" [ref=f13e592] [cursor=pointer]:
                  - /url: https://cdn.turtlemintinsurance.com/wp-content/uploads/BranchList.pdf
          - generic [ref=f13e593]:
            - paragraph [ref=f13e594]: Contact
            - generic [ref=f13e595]:
              - paragraph [ref=f13e596]: "Registered & Corporate Office :"
              - paragraph [ref=f13e597]: The ORB – Sahar, 4B, 1st Floor, A Wing, Marol Village, Andheri (East), Mumbai – 400099, Maharashtra, India
              - paragraph [ref=f13e598]: For Customers
              - paragraph [ref=f13e599]:
                - link "1800 267 6010" [ref=f13e600] [cursor=pointer]:
                  - /url: tel:18002676010
              - paragraph [ref=f13e601]:
                - link "support@turtlemint.com" [ref=f13e602] [cursor=pointer]:
                  - /url: mailto:support@turtlemint.com
              - paragraph [ref=f13e603]: For Partners
              - paragraph [ref=f13e604]:
                - link "1800 266 0101" [ref=f13e605] [cursor=pointer]:
                  - /url: tel:18002660101
              - paragraph [ref=f13e606]:
                - link "pospsupport@turtlemint.com" [ref=f13e607] [cursor=pointer]:
                  - /url: mailto:pospsupport@turtlemint.com
              - paragraph [ref=f13e608]
          - generic [ref=f13e610]:
            - paragraph [ref=f13e611]: Turtlemint Insurance Broking Services Pvt Ltd
            - paragraph [ref=f13e612]:
              - link "IRDAI License No. 487" [ref=f13e613] [cursor=pointer]:
                - /url: /irda-license/
              - text: ",CIN: U66000MH2013PTC249565Composite Broker"
            - paragraph [ref=f13e614]: "Principal Officer: Vilas Gandre"
            - paragraph [ref=f13e615]:
              - link "8828802996" [ref=f13e616] [cursor=pointer]:
                - /url: tel:+918828802996
            - paragraph [ref=f13e617]: "Secured by:"
            - paragraph [ref=f13e618]
        - paragraph [ref=f13e621]: Insurance is the subject matter of the solicitation. For more details on policy terms, conditions, exclusions, limitations, please refer/read policy brochure carefully before concluding sale.
        - separator [ref=f13e622]
        - generic [ref=f13e623]:
          - paragraph [ref=f13e624]: ©2026 Turtlemint, All Rights Reserved.
          - generic [ref=f13e625]:
            - paragraph [ref=f13e626]:
              - link "Policy Statements" [ref=f13e627] [cursor=pointer]:
                - /url: /privacy/
            - paragraph [ref=f13e628]:
              - link "Terms & Conditions" [ref=f13e629] [cursor=pointer]:
                - /url: /terms/
      - generic [ref=f13e631]:
        - figure [ref=f13e632]:
          - img "Turtlemint Logo" [ref=f13e633]
        - paragraph [ref=f13e634]:
          - text: Turtlemint Insurance is a part of the
          - mark [ref=f13e635]:
            - strong [ref=f13e636]: Turtlemint Fintech Solutions Ltd.
            - text: (
            - link [ref=f13e637] [cursor=pointer]:
              - /url: https://www.turtlemint.com/
              - strong [ref=f13e638]: Turtlemint.com
            - text: )
  - img [ref=f13e644] [cursor=pointer]
  - iframe [ref=f13e647]:
    - generic [ref=f14e6]:
      - text: protected by
      - strong [ref=f14e7]: reCAPTCHA
```

# Test source

```ts
  1  | import { Page, Locator, expect } from "@playwright/test";
  2  | import { TestUtil } from "../Utils/TestUtil.page";
  3  | import { threadId } from "node:worker_threads";
  4  | 
  5  | export class Car {
  6  | 
  7  |     readonly page: Page;
  8  | 
  9  |     readonly carDrop: Locator;
  10 |     readonly carInsuranceOptions: Locator;
  11 |     readonly CarList: Locator;
  12 |     readonly Garage: Locator;
  13 |     readonly CarInsurance: Locator;
  14 | 
  15 |     ///National
  16 |     readonly Regnum: Locator;
  17 |     readonly GetQuotes: Locator;
  18 |     readonly Errormsg: Locator;
  19 |     readonly back: Locator;
  20 |     readonly carInfotext: Locator;
  21 |     readonly QuoteWithoutCar: Locator;
  22 |     readonly CSR: Locator;
  23 | 
  24 | 
  25 | 
  26 |     constructor(page: Page) {
  27 |         this.page = page;
  28 | 
  29 |         this.carDrop = page.locator("//button[@aria-label='Car submenu']");
  30 |         this.carInsuranceOptions = this.page.locator(
  31 |             "xpath=//a[@href='/car-insurance/car-insurance-companies/']/following-sibling::button/following-sibling::ul//a/span"
  32 |         );
  33 |         this.CarList = this.page.locator(
  34 |             "xpath=//a[@href='/car-insurance/car-insurance-companies/']/parent::li/following-sibling::li/a/span"
  35 |         )
  36 |         this.Garage = this.page.locator(
  37 |             "xpath=//a[@href='/car-insurance/cashless-car-garages/']/following-sibling::button/following-sibling::ul//a/span"
  38 |         )
  39 |         this.CarInsurance = this.page.locator(
  40 |             "xpath=//a[@href='/car-insurance/car-insurance-companies/']"
  41 |         )
  42 |         this.Regnum = this.page.locator("//input[@id='regNumber']");
  43 |         this.GetQuotes = this.page.locator("//a[normalize-space()='Get Quotes']")
  44 |         this.Errormsg = this.page.locator("//p[text()='Enter valid registration number']");
  45 |         this.back = this.page.locator("//span[text()='Back']");
  46 |         this.carInfotext = this.page.locator("//h3[text()='Car registration information']")
  47 |         this.QuoteWithoutCar = this.page.locator("//a[@href='https://app.turtlemintinsurance.com/v2/car-insurance/car-profile/car-registration-info']");
  48 |         this.CSR = this.page.locator("#claim-settlement-ratio p");
  49 |     }
  50 | 
  51 |     async CarPage() {
  52 |         await TestUtil.click(this.carDrop, 'car dropdown clicked');
  53 |         const option = await this.carInsuranceOptions.allTextContents();
  54 |         console.log('Total insurnace: ', option.length);
  55 |         console.log('Options:', option);
  56 |         expect(option.length).toBe(10);
  57 |         const list = await this.CarList.allTextContents();
  58 |         console.log("List under car dropdown: ", list.length);
  59 |         console.log('Lists:', list)
  60 |         expect(list.length).toBe(8)
  61 | 
  62 |         const garage = await this.Garage.allTextContents();
  63 |         console.log("List under cashless garage: ", garage.length);
  64 |         console.log('Lists:', garage)
  65 |         expect(garage.length).toBe(9)
  66 | 
  67 |         await TestUtil.click(this.carDrop, 'car dropdown clicked')
  68 |         await this.CarInsurance.hover();
  69 |         await this.carInsuranceOptions.filter({ hasText: 'National Car Insurance' }).click();
  70 |         console.log('National insurnace Clicked');
  71 | 
  72 |         await TestUtil.fill(this.Regnum.nth(0), 'MH-01-KJ-1927', 'Invalid number entered');
  73 |         await TestUtil.click(this.GetQuotes, 'get Quotes clicked');
  74 |         expect(this.Errormsg).toHaveText('Enter valid registration number');
  75 |         await TestUtil.fill(this.Regnum.nth(0), 'MH12UA7577', 'Entred valid Registration number');
  76 |         await TestUtil.click(this.GetQuotes, 'Get Quotes Clikced');
  77 |         expect(this.carInfotext).toBeVisible();
  78 |         await TestUtil.click(this.back, 'Back clicked');
  79 |         expect(this.QuoteWithoutCar.nth(0)).toBeVisible();
> 80 |         expect(this.CSR).toHaveText('86%');
     |                          ^ Error: expect(locator).toHaveText(expected) failed
  81 |         console.log("National CSR : ", await this.CSR.nth(0).allTextContents());
  82 |         console.log("Industry Average CSR: ",await this.CSR.nth(2).allTextContents());
  83 | 
  84 | 
  85 | 
  86 | 
  87 | 
  88 |     }
  89 | 
  90 | }
```