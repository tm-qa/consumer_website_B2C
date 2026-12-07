# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CarRedirection.spec.ts >> Car validation
- Location: tests/CarRedirection.spec.ts:10:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "5"
Received: 5
```

# Page snapshot

```yaml
- generic [active] [ref=f21e1]:
  - generic [ref=f21e2]:
    - banner [ref=f21e3]:
      - generic [ref=f21e5]:
        - link [ref=f21e7] [cursor=pointer]:
          - /url: https://www.turtlemintinsurance.com/
          - img "Turtlemint Insurance" [ref=f21e8]
        - generic [ref=f21e9]:
          - navigation "Primary Header Menu" [ref=f21e11]:
            - list "Primary Header Menu" [ref=f21e12]:
              - listitem [ref=f21e13]:
                - link "Car" [ref=f21e14] [cursor=pointer]:
                  - /url: /car-insurance/
                - button "Car submenu" [ref=f21e15] [cursor=pointer]
              - listitem [ref=f21e17]:
                - link "Bike" [ref=f21e18] [cursor=pointer]:
                  - /url: /bike-insurance/
                - button "Bike submenu" [ref=f21e19] [cursor=pointer]
              - listitem [ref=f21e21]:
                - link "Health" [ref=f21e22] [cursor=pointer]:
                  - /url: /health-insurance/
                - button "Health submenu" [ref=f21e23] [cursor=pointer]
              - listitem [ref=f21e25]:
                - link "Life" [ref=f21e26] [cursor=pointer]:
                  - /url: /life-insurance/
                - button "Life submenu" [ref=f21e27] [cursor=pointer]
          - navigation "Header Mobile Bottom" [ref=f21e30]:
            - list "Header Mobile Bottom" [ref=f21e31]:
              - listitem [ref=f21e32]:
                - link "Raise A Claim" [ref=f21e33] [cursor=pointer]:
                  - /url: /raise-claim/
            - link "Become A PoSP With Us" [ref=f21e36] [cursor=pointer]:
              - /url: https://turtlemintpro.onelink.me/vFlk/1aae1fe7
    - generic [ref=f21e38]:
      - generic [ref=f21e41]:
        - link "Home" [ref=f21e43] [cursor=pointer]:
          - /url: https://www.turtlemintinsurance.com
        - text: ">"
        - link "Car Insurance" [ref=f21e45] [cursor=pointer]:
          - /url: https://www.turtlemintinsurance.com/car-insurance/
        - text: ">"
        - link "Car Insurance Companies" [ref=f21e47] [cursor=pointer]:
          - /url: https://www.turtlemintinsurance.com/car-insurance/car-insurance-companies/
        - text: "> National Car Insurance"
      - generic [ref=f21e48]:
        - generic [ref=f21e49]:
          - img "National Car Insurance Logo" [ref=f21e50]
          - heading "National Car Insurance" [level=1] [ref=f21e51]
          - generic [ref=f21e52]:
            - paragraph [ref=f21e53]:
              - link "Third Party Car Insurance" [ref=f21e54] [cursor=pointer]:
                - /url: /car-insurance/third-party-car-insurance/
            - generic [ref=f21e55]: ","
            - paragraph [ref=f21e56]:
              - link "Comprehensive Car Insurance" [ref=f21e57] [cursor=pointer]:
                - /url: /car-insurance/comprehensive-car-insurance/
            - generic [ref=f21e58]: ","
            - paragraph [ref=f21e59]:
              - link "Own Damage Car Insurance" [ref=f21e60] [cursor=pointer]:
                - /url: /car-insurance/articles/standalone-own-damage-insurance/
          - generic [ref=f21e63]:
            - generic [ref=f21e67]:
              - textbox "Car Number (MH01MK8282)" [ref=f21e68]: MH12UA7577
              - button "Get Quotes" [ref=f21e69]:
                - generic "National Car Insurance Quotes" [ref=f21e70] [cursor=pointer]: Get Quotes
            - link "Get Quotes Without Car Number" [ref=f21e72] [cursor=pointer]:
              - /url: https://app.turtlemintinsurance.com/v2/car-insurance/car-profile/car-registration-info
        - generic [ref=f21e75]:
          - generic [ref=f21e76]:
            - paragraph [ref=f21e78]: Year of Inception
            - paragraph [ref=f21e79]: "1906"
          - generic [ref=f21e80]:
            - paragraph [ref=f21e82]: No. of Branches
            - paragraph [ref=f21e83]: 2,000+
          - generic [ref=f21e84]:
            - paragraph [ref=f21e86]: Cashless Garages
            - paragraph [ref=f21e87]: 3,100+
    - navigation [ref=f21e92]:
      - list [ref=f21e93]:
        - listitem [ref=f21e94]:
          - link "National" [ref=f21e95] [cursor=pointer]:
            - /url: "#top"
        - listitem [ref=f21e96]:
          - link "Plans" [ref=f21e97] [cursor=pointer]:
            - /url: "#plans"
        - listitem [ref=f21e98]:
          - link "Premium Calculator" [ref=f21e99] [cursor=pointer]:
            - /url: "#premium-calculator"
        - listitem [ref=f21e100]:
          - link "Features" [ref=f21e101] [cursor=pointer]:
            - /url: "#features"
        - listitem [ref=f21e102]:
          - link "Exclusions" [ref=f21e103] [cursor=pointer]:
            - /url: "#exclusions"
        - listitem [ref=f21e104]:
          - link "Renewal" [ref=f21e105] [cursor=pointer]:
            - /url: "#renewal"
        - listitem [ref=f21e106]:
          - link "Claims" [ref=f21e107] [cursor=pointer]:
            - /url: "#claims"
        - listitem [ref=f21e108]:
          - link "Customer Care" [ref=f21e109] [cursor=pointer]:
            - /url: "#customer-care"
        - listitem [ref=f21e110]:
          - link "Cashless Garages" [ref=f21e111] [cursor=pointer]:
            - /url: "#nh-search-box"
        - listitem [ref=f21e112]:
          - generic [ref=f21e113] [cursor=pointer]: More
    - generic [ref=f21e119]:
      - heading "About National Car Insurance" [level=2] [ref=f21e120]
      - generic [ref=f21e121]: National Insurance is a public sector general insurance company which is wholly owned by the Government of India. The company was first established in the year 1906 in Kolkata was nationalised in the year 1972. Due to its history, the company is trusted and very popular among individuals looking to buy general insurance policies. The company not only offers general insurance solutions in India but in Nepal as well.
      - paragraph [ref=f21e123]:
        - generic "Read More About National Car Insurance" [ref=f21e124] [cursor=pointer]: Read More
    - generic [ref=f21e128]:
      - generic [ref=f21e129]:
        - generic [ref=f21e130]:
          - heading "National Claim Settlement Ratio" [level=2] [ref=f21e131]
          - generic [ref=f21e132]:
            - generic [ref=f21e133]:
              - paragraph [ref=f21e134]: 86%
              - paragraph [ref=f21e135]: National
            - generic [ref=f21e136]:
              - paragraph [ref=f21e137]: 94.67%
              - paragraph [ref=f21e138]: Industry Average
          - paragraph [ref=f21e140]: Car claim settlement ratio is the percentage of claims settled against the total claims received by the insurance company in a given fiscal year. National has a claim settlement ratio of 86%, as compared to the industry average of 94.67%.
        - generic [ref=f21e141]:
          - heading "National Car Insurance Plans Overview" [level=2] [ref=f21e142]
          - paragraph [ref=f21e144]: "National car insurance offers 2 car insurance plans. The premium of these plans starts from Rs. 1994/yr. Details of the comprehensive coverage provided by the following 2 National car insurance plans are listed below:"
          - generic [ref=f21e145]:
            - generic [ref=f21e147]:
              - generic [ref=f21e148]:
                - link "Comprehensive" [ref=f21e149] [cursor=pointer]:
                  - /url: https://www.turtlemintinsurance.com/car-insurance/national/comprehensive/
                - paragraph [ref=f21e151]: Starting Premium- ₹ 2,757/yr
              - generic [ref=f21e152]:
                - paragraph
                - paragraph [ref=f21e153]: There are types of National Comprehensive plans
                - list [ref=f21e154]:
                  - listitem [ref=f21e155]:
                    - strong [ref=f21e156]: Comprehensive plans-
                    - text: comprehensive plans are called package car insurance policies. Under these policies, coverage is allowed for third party liability as well as the damages suffered by the car. If the car is damaged and needs repairs or if it is stolen, the comprehensive policy would cover the damages and pay a claim. Personal accident cover is also available under comprehensive policies.
                - paragraph
              - paragraph [ref=f21e157]:
                - generic "Read More About Comprehensive" [ref=f21e158] [cursor=pointer]: Read More
              - button [ref=f21e161]:
                - link "Buy Now" [ref=f21e162] [cursor=pointer]:
                  - /url: https://app.turtlemintinsurance.com/v2/car-insurance/car-profile/car-registration-info?_gl=1*7bi1bc*_ga*MjEzOTc5NzU4LjE3MDI1NTM5ODI.*_ga_RKQFLJSGZQ*MTcwMjU1Mzk4Mi4xLjEuMTcwMjU1NDM2OS42MC4wLjA
            - generic [ref=f21e164]:
              - generic [ref=f21e165]:
                - link "Third Party" [ref=f21e166] [cursor=pointer]:
                  - /url: https://www.turtlemintinsurance.com/car-insurance/national/third-party/
                - paragraph [ref=f21e168]: Starting Premium- ₹ 1,994/yr
              - generic [ref=f21e169]:
                - paragraph
                - paragraph [ref=f21e170]: There are types of National Third Party plans
                - list [ref=f21e171]:
                  - listitem [ref=f21e172]:
                    - strong [ref=f21e173]: Third-party liability plans-
                    - text: these plans are mandatorily required on all cars as per the directives of the Motor Vehicles Act, 1988. A third-party liability policy covers third-party liability which incurs when you physically hurt an individual or damage someone else’s property. Third-party plans might also have a personal accident cover which covers the owner/driver of the car against accidental deaths and disablements.
                - paragraph
              - paragraph [ref=f21e174]:
                - generic "Read More About Third Party" [ref=f21e175] [cursor=pointer]: Read More
              - button [ref=f21e178]:
                - link "Buy Now" [ref=f21e179] [cursor=pointer]:
                  - /url: https://app.turtlemintinsurance.com/v2/car-insurance/car-profile/car-registration-info?_gl=1*7bi1bc*_ga*MjEzOTc5NzU4LjE3MDI1NTM5ODI.*_ga_RKQFLJSGZQ*MTcwMjU1Mzk4Mi4xLjEuMTcwMjU1NDM2OS42MC4wLjA
        - generic [ref=f21e182]:
          - generic [ref=f21e184]:
            - heading "National Premium Calculator" [level=2] [ref=f21e185]
            - paragraph [ref=f21e187]: Use our National car insurance premium calculator to estimate National car insurance premium for your car within 30 seconds
          - generic [ref=f21e193]:
            - generic [ref=f21e197]:
              - textbox "Car Number (MH01MK8282)" [ref=f21e198]
              - button "Check Premium" [ref=f21e199]:
                - generic "National Car Insurance Quotes" [ref=f21e200] [cursor=pointer]: Check Premium
            - link "Get Quotes Without Car Number" [ref=f21e202] [cursor=pointer]:
              - /url: https://app.turtlemintinsurance.com/v2/car-insurance/car-profile/car-registration-info
        - generic [ref=f21e206]:
          - heading "National Cashless Garages" [level=2] [ref=f21e207]
          - paragraph [ref=f21e209]: "National has a network of 233 cashless garages across India. To find the nearest National authorised cashless garage, enter your location below:"
          - paragraph [ref=f21e212]:
            - generic [ref=f21e213]: Search City
            - generic [ref=f21e214]:
              - textbox "Search your city" [ref=f21e215]
              - generic [ref=f21e216] [cursor=pointer]
          - generic [ref=f21e218]:
            - link [ref=f21e219] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages/delhi/
              - generic "National Cashless Garages In Delhi" [ref=f21e220]
              - paragraph [ref=f21e222]: Delhi
            - link [ref=f21e223] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages/mumbai/
              - generic "National Cashless Garages In Mumbai" [ref=f21e224]
              - paragraph [ref=f21e226]: Mumbai
            - link [ref=f21e227] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages/pune/
              - generic "National Cashless Garages In Pune" [ref=f21e228]
              - paragraph [ref=f21e230]: Pune
            - link [ref=f21e231] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages/kolkata/
              - generic "National Cashless Garages In Kolkata" [ref=f21e232]
              - paragraph [ref=f21e234]: Kolkata
          - paragraph [ref=f21e236]:
            - link "Check National Cashless Garages List" [ref=f21e237] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages
        - generic [ref=f21e243]:
          - heading "Add-ons Available Under National Car Insurance Plans" [level=2] [ref=f21e244]
          - paragraph [ref=f21e246]: "Add-ons are additional coverage benefits which can be chosen voluntarily by paying an additional premium. Add-ons help increase the scope of coverage of the Car insurance policy. National Car insurance plans offer the following types of add-ons with the comprehensive policy:"
          - generic [ref=f21e247]:
            - generic [ref=f21e248]:
              - paragraph [ref=f21e249]:
                - button [expanded] [ref=f21e250] [cursor=pointer]:
                  - heading "Nil depreciation" [level=3] [ref=f21e251]
              - generic "Nil depreciation" [ref=f21e252]: Nil depreciation which removes the effect of depreciation applicable on the car’s parts in case of a claim
            - paragraph [ref=f21e256]:
              - button [expanded] [ref=f21e257] [cursor=pointer]:
                - heading "Nil depreciation plus" [level=3] [ref=f21e258]
            - paragraph [ref=f21e260]:
              - button [expanded] [ref=f21e261] [cursor=pointer]:
                - heading "Invoice protect" [level=3] [ref=f21e262]
          - paragraph [ref=f21e264]:
            - generic "View More National Car Insurance Add-ons" [ref=f21e265] [cursor=pointer]: View More
        - generic [ref=f21e270]:
          - heading "Features Of National Car Insurance Plans" [level=2] [ref=f21e271]
          - generic [ref=f21e272]:
            - paragraph [ref=f21e273]: Car insurance policies offered by National Insurance come with a lot of features and benefits which include the following
            - list [ref=f21e274]:
              - listitem [ref=f21e275]: There is a range of policies to choose from. The company, therefore, offers a readymade car insurance plan to all types of customers.
              - listitem [ref=f21e276]: The company has a tie-up with a large number of garages across India to facilitate easy cashless claim settlement.
              - listitem [ref=f21e277]: The company enjoys the trust of individuals and its car insurance plans are quite popular.
              - listitem [ref=f21e278]: The car insurance plans are affordably priced so that individuals can easily pay the premiums.
            - paragraph [ref=f21e279]: "Coverage under National Insurance car insurance policies:"
            - list [ref=f21e280]:
              - listitem [ref=f21e281]: Liability suffered if an individual is physically injured or wounded by the car
              - listitem [ref=f21e282]: Liability suffered if an individual is killed by the car
              - listitem [ref=f21e283]: Liability suffered if the car damages any individual’s property
              - listitem [ref=f21e284]: Accidental deaths or disablements wherein a lump sum benefit is paid. Sum insured for persona accident cover is INR 15 lakhs
            - paragraph [ref=f21e285]: Comprehensive policies, on the other hand, cover the following instances
            - list [ref=f21e286]:
              - listitem [ref=f21e287]: Natural disasters like earthquakes, floods, landslides, subsidence, rockslides, typhoon, storm, lightning, etc.
              - listitem [ref=f21e288]: Man-made disasters like riots, malicious acts, terrorist acts, strikes, theft, fire, explosion or implosion, etc.
              - listitem [ref=f21e289]: Damages suffered when the car is being transported from one place to another through water, air, road or rail
          - paragraph [ref=f21e291]:
            - generic "Read More National Car Insurance Features" [ref=f21e292] [cursor=pointer]: Read More
        - generic [ref=f21e297]:
          - heading "Exclusions Under National Car Insurance Plans" [level=2] [ref=f21e298]
          - generic [ref=f21e299]:
            - paragraph [ref=f21e300]: Though car insurance policies offered by National Insurance Company offers a range of coverage benefits, there are some instances which are not covered under the plan. These instances are called exclusions and the common policy exclusions include the following
            - list [ref=f21e301]:
              - listitem [ref=f21e302]: Depreciation and normal wear and tear of the car
              - listitem [ref=f21e303]: Damages suffered when driving under the influence, without a valid license and outside the borders of India
              - listitem [ref=f21e304]: If the car is used in violation of its limitations of use, the subsequent losses would not be covered
              - listitem [ref=f21e305]: Consequential losses are not covered
              - listitem [ref=f21e306]: The loss suffered due to war or war-like situations
              - listitem [ref=f21e307]: Claims because of contractual liability
          - paragraph [ref=f21e309]:
            - generic "Read More National Car Insurance Exclusions" [ref=f21e310] [cursor=pointer]: Read More
        - generic [ref=f21e316]:
          - heading "How To Raise A Claim Under National Car Insurance" [level=2] [ref=f21e317]
          - generic [ref=f21e318]:
            - list [ref=f21e319]:
              - listitem [ref=f21e320]:
                - strong [ref=f21e321]: If there is a third party claim
            - paragraph [ref=f21e322]: "If you have harmed a third party or damaged someone’s property, the claim process would be as follows:"
            - list [ref=f21e323]:
              - listitem [ref=f21e324]: Inform the insurance company immediately after a claim
              - listitem [ref=f21e325]: File an FIR with the local police authority
              - listitem [ref=f21e326]: The claim would be handled by the motor accidents tribunal
              - listitem [ref=f21e327]: The tribunal would rule the liability that you have incurred for the damages caused
              - listitem [ref=f21e328]:
                - text: The liability would then be paid by the insurance company and the claim would be settled
                - list [ref=f21e329]:
                  - listitem [ref=f21e330]:
                    - strong [ref=f21e331]: If your own car is damaged
            - paragraph [ref=f21e332]: If your car itself suffers damages, it is called own damage claim. In that case, the steps are as follows
            - list [ref=f21e333]:
              - listitem [ref=f21e334]: Inform the insurance company immediately. When you do so the company would mention the nearest tied-up garages where you should take your car. If the car is taken to a non-preferred garage, the claim is settled on reimbursement. You are required to bear the charges and the charges are then reimbursed by the insurer.
              - listitem [ref=f21e335]: Once the car is in a preferred garage, the insurer’s surveyor would visit and assess the damages and prepare a report
              - listitem [ref=f21e336]: The insurance company approves the claim based on the surveyor’s report
              - listitem [ref=f21e337]: The repairs are then done on the car
              - listitem [ref=f21e338]:
                - text: Once the repairs are complete, the insurance company settles the garage bill. You have to pay any excess cost to take delivery of the car.
                - list [ref=f21e339]:
                  - listitem [ref=f21e340]:
                    - strong [ref=f21e341]: If the car is stolen
            - paragraph [ref=f21e342]: In case you lose your car to theft, the following steps would have to be taken
            - list [ref=f21e343]:
              - listitem [ref=f21e344]: Inform the insurance company immediately
              - listitem [ref=f21e345]: Inform the police and file an FIR
              - listitem [ref=f21e346]: The police would try to trace your car and if they are unsuccessful, they would issue a non-traceable certificate
              - listitem [ref=f21e347]: Present this certificate and the insurance company would settle your claim.
            - paragraph [ref=f21e348]: Another alternative for getting your car insurance claim settlements is through Turtlemint. Turtlemint offers you easy assistance in getting your claim settled at the earliest possible time. All you have to do is inform Turtlemint at their toll-free number 1800 266 0101 or at their email id claims@turtlemint.com. Once Turtlemint’s claim team is notified of the claim they would take the necessary steps to get your claim settled and you would be spared the hassles.
          - paragraph [ref=f21e350]:
            - generic "Read More About Claim Process Of National Car Insurance" [ref=f21e351] [cursor=pointer]: Read More
        - generic [ref=f21e357]:
          - heading "Documents Required For Claims" [level=2] [ref=f21e358]
          - generic [ref=f21e359]:
            - generic [ref=f21e360]:
              - paragraph [ref=f21e361]: When you raise a claim for your car insurance policy, various documents are required. These include the following
              - list [ref=f21e362]:
                - listitem [ref=f21e363]: Claim form
                - listitem [ref=f21e364]: Copy of RC book of the car
                - listitem [ref=f21e365]: Copy of PUC certificate
                - listitem [ref=f21e366]: Copy of your driving license
                - listitem [ref=f21e367]: Your KYC documents
                - listitem [ref=f21e368]: Police FIR for third party and theft claims
            - paragraph [ref=f21e370]:
              - generic "Check The List Of Documents Required To Raise A National Car Insurance Claim" [ref=f21e371] [cursor=pointer]: Read More
        - generic [ref=f21e375]:
          - heading "National Customer Care" [level=2] [ref=f21e376]
          - generic [ref=f21e377]:
            - generic [ref=f21e378]:
              - paragraph [ref=f21e380]: Customer Care Number
              - paragraph [ref=f21e381]:
                - link "1800 3450 330" [ref=f21e382] [cursor=pointer]:
                  - /url: tel:18003450330
            - generic [ref=f21e383]:
              - paragraph [ref=f21e385]: Email ID
              - paragraph [ref=f21e386]:
                - link "customer.support@nic.co.in" [ref=f21e387] [cursor=pointer]:
                  - /url: mailto:customer.support@nic.co.in
        - generic [ref=f21e391]:
          - heading "National Car Insurance Renewal Process" [level=2] [ref=f21e392]
          - generic [ref=f21e393]:
            - paragraph [ref=f21e394]: If you are an existing customer of National Insurance Company and want to renew its car’s insurance policy you can do so online. The process is simple and includes the following steps
            - list [ref=f21e395]:
              - listitem [ref=f21e396]: Visit the company’s website at https://nationalinsurance.nic.co.in/en/ and choose ‘Motor’ under the tab ‘Products’
              - listitem [ref=f21e397]: A new page would open where, at the bottom, you have the option to renew the policy online. Click on ‘Renew Existing Policy’ and a new tab would open
              - listitem [ref=f21e398]: You would have to enter your policy number and a Captcha code shown on the screen and select ‘Renew policy’
              - listitem [ref=f21e399]: You would be able to check your existing policy details and the terms of renewal
              - listitem [ref=f21e400]: Pay the renewal premium online and your policy would be renewed
            - paragraph [ref=f21e401]: Turtlemint also offers you an easy solution for renewing your National Insurance car insurance policy. Through Turtlemint’s you can, in fact, renew your policy after assessing other available car insurance plans in the market. You can, therefore, get a policy which has the best coverage benefits and comes at a reasonable premium.
            - paragraph [ref=f21e402]: To renew your policy through Turtlemint, the following steps would have to be taken
            - list [ref=f21e403]:
              - listitem [ref=f21e404]: Visit www.turtlemintinsurance.com and choose ‘Car’
              - listitem [ref=f21e405]: Enter the registration number of your car along with its make, model and variant, registration year and other relevant details
              - listitem [ref=f21e406]: You would also have to provide the details of your existing policy and whether or not there have been claims in the last year
              - listitem [ref=f21e407]: You can then provide your contact details for personalised assistance in renewing your car insurance policy
              - listitem [ref=f21e408]: Thereafter Turtlemint would give you the quotes of different car insurance policies offered by leading insurance companies.
              - listitem [ref=f21e409]: Choose the best policy as per your coverage requirements and premium affordability
              - listitem [ref=f21e410]: Pay the premium online and the policy would be renewed instantly.
          - paragraph [ref=f21e412]:
            - generic "Read More Renewal National Car Insurance" [ref=f21e413] [cursor=pointer]: Read More
        - generic [ref=f21e419]:
          - paragraph [ref=f21e420]: Latest Articles On National
          - generic [ref=f21e422]:
            - link "Violating Traffic Rules? You might end up Paying a Higher Motor Insurance premium Violating Traffic Rules? You might end up Paying a Higher Motor Insurance premium The Insurance Regulatory and Development Authority of India (IRDAI) continuously makes changes in insurance plans to make them relevant to the changing dynamics of the market. Recently, with respect... Sidharth Hampanavar | Feb 22, 2021" [ref=f21e424] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/articles/violating-traffic-rules-you-might-end-up-paying-a-higher-motor-insurance-premium/
              - img "Violating Traffic Rules? You might end up Paying a Higher Motor Insurance premium" [ref=f21e426]
              - paragraph [ref=f21e427]: Violating Traffic Rules? You might end up Paying a Higher Motor Insurance premium
              - paragraph [ref=f21e428]: The Insurance Regulatory and Development Authority of India (IRDAI) continuously makes changes in insurance plans to make them relevant to the changing dynamics of the market. Recently, with respect...
              - generic [ref=f21e429]:
                - paragraph [ref=f21e430]: Sidharth Hampanavar
                - generic [ref=f21e431]: "|"
                - paragraph [ref=f21e432]: Feb 22, 2021
            - link "Now PUC Certificate is a must for Motor Insurance renewals Now PUC Certificate is a must for Motor Insurance renewals Pollution has been a grave concern all over the world and especially in the National Capital Region (NCR), the problem is quite intense. The levels of air pollution in the NCR have been so high that... Rupanjali Mitra Basu | Sep 14, 2020" [ref=f21e434] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/articles/now-puc-certificate-is-a-must-for-motor-insurance-renewals/
              - img "Now PUC Certificate is a must for Motor Insurance renewals" [ref=f21e436]
              - paragraph [ref=f21e437]: Now PUC Certificate is a must for Motor Insurance renewals
              - paragraph [ref=f21e438]: Pollution has been a grave concern all over the world and especially in the National Capital Region (NCR), the problem is quite intense. The levels of air pollution in the NCR have been so high that...
              - generic [ref=f21e439]:
                - paragraph [ref=f21e440]: Rupanjali Mitra Basu
                - generic [ref=f21e441]: "|"
                - paragraph [ref=f21e442]: Sep 14, 2020
            - link "Check Vehicle Insurance Status Online Check Vehicle Insurance Status Online Vehicle insurance which is also known as motor insurance is insurance for two-wheelers, cars and commercial vehicle. The main objective of these insurance plans is to provide protection against... Rupanjali Mitra Basu | Oct 16, 2019" [ref=f21e444] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/articles/check-vehicle-insurance-status-online/
              - img "Check Vehicle Insurance Status Online" [ref=f21e446]
              - paragraph [ref=f21e447]: Check Vehicle Insurance Status Online
              - paragraph [ref=f21e448]: Vehicle insurance which is also known as motor insurance is insurance for two-wheelers, cars and commercial vehicle. The main objective of these insurance plans is to provide protection against...
              - generic [ref=f21e449]:
                - paragraph [ref=f21e450]: Rupanjali Mitra Basu
                - generic [ref=f21e451]: "|"
                - paragraph [ref=f21e452]: Oct 16, 2019
          - paragraph [ref=f21e454]:
            - link "View All Articles" [ref=f21e455] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/?s=National&category_name=car-insurance
        - generic [ref=f21e461]:
          - paragraph [ref=f21e462]: FAQs
          - generic [ref=f21e463]:
            - paragraph [ref=f21e465]:
              - button "What are compulsory and voluntary deductibles?" [ref=f21e466] [cursor=pointer]
            - paragraph [ref=f21e468]:
              - button "Is compulsory deductible fixed?" [ref=f21e469] [cursor=pointer]
            - paragraph [ref=f21e471]:
              - button "Can a lapsed car insurance policy be renewed?" [ref=f21e472] [cursor=pointer]
          - paragraph [ref=f21e474]:
            - generic "View More National FAQs" [ref=f21e475] [cursor=pointer]: View More
      - generic [ref=f21e478]:
        - generic [ref=f21e479]:
          - img "Book an Expert Call" [ref=f21e480]
          - img "Book an Expert Call" [ref=f21e481]
          - generic [ref=f21e482]:
            - paragraph [ref=f21e483]: Get All Your Insurance Questions Answered For
            - paragraph [ref=f21e484]: FREE
            - button "Book an Expert Call" [ref=f21e485]
            - paragraph [ref=f21e487]: No charges. No spam!
        - generic [ref=f21e491]:
          - paragraph [ref=f21e492]: Manage All Your Policies In One Place
          - list [ref=f21e493]:
            - listitem [ref=f21e494]: All policies, one app
            - listitem [ref=f21e495]: Free claim service
            - listitem [ref=f21e496]: All policies explained
            - listitem [ref=f21e497]: Consult an expert
          - button [ref=f21e498]:
            - link "Download Now" [ref=f21e499] [cursor=pointer]:
              - /url: https://turtlemint.onelink.me/b9Hg/0hkazw9s
        - generic [ref=f21e502]:
          - heading "Car Insurance Companies Similar To National" [level=2] [ref=f21e503]
          - generic [ref=f21e504]:
            - link [ref=f21e507] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/bajaj-general/
              - img "Bajaj Car Insurance Logo" [ref=f21e508]
            - link [ref=f21e511] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/cholamandalam/
              - img "Cholamandalam Car Insurance Logo" [ref=f21e512]
            - link [ref=f21e515] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/generali-central/
              - img "Generali Central Car Insurance Logo" [ref=f21e516]
            - link [ref=f21e519] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/hdfc-ergo/
              - img "HDFC ERGO Car Insurance Logo" [ref=f21e520]
            - link [ref=f21e523] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/icici-lombard/
              - img "ICICI Lombard Car Insurance Logo" [ref=f21e524]
            - link [ref=f21e527] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/car-insurance/iffco-tokio/
              - img "IFFCO Tokio Car Insurance Logo" [ref=f21e528]
          - paragraph [ref=f21e530]:
            - generic "View More Car Insurance Companies" [ref=f21e531] [cursor=pointer]: More Insurers
    - contentinfo [ref=f21e534]:
      - generic [ref=f21e536]:
        - generic [ref=f21e537]:
          - generic [ref=f21e538]:
            - link [ref=f21e540] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/
              - img "Turtlemint Insurance" [ref=f21e541]
            - list [ref=f21e542]:
              - listitem [ref=f21e543]:
                - link "Twitter" [ref=f21e544] [cursor=pointer]:
                  - /url: https://twitter.com/helloturtlemint
              - listitem [ref=f21e546]:
                - link "Instagram" [ref=f21e547] [cursor=pointer]:
                  - /url: https://www.instagram.com/turtlemint.insurance/
              - listitem [ref=f21e549]:
                - link "Facebook" [ref=f21e550] [cursor=pointer]:
                  - /url: https://www.facebook.com/turtlemint.insurance/
              - listitem [ref=f21e552]:
                - link "Linkedin" [ref=f21e553] [cursor=pointer]:
                  - /url: https://in.linkedin.com/company/turtlemint
              - listitem [ref=f21e555]:
                - link "Youtube" [ref=f21e556] [cursor=pointer]:
                  - /url: https://www.youtube.com/c/InsuranceGyan
          - generic [ref=f21e558]:
            - paragraph [ref=f21e559]: Get Insured
            - generic [ref=f21e560]:
              - paragraph [ref=f21e561]:
                - link "Car Insurance" [ref=f21e562] [cursor=pointer]:
                  - /url: /car-insurance/
              - paragraph [ref=f21e563]:
                - link:
                  - /url: /two-wheeler-insurance
                - link "Bike Insurance" [ref=f21e564] [cursor=pointer]:
                  - /url: /bike-insurance/
              - paragraph [ref=f21e565]:
                - link:
                  - /url: /car-insurance
                - link "Health Insurance" [ref=f21e566] [cursor=pointer]:
                  - /url: /health-insurance/
              - paragraph [ref=f21e567]:
                - link:
                  - /url: /two-wheeler-insurance
                - link "Life Insurance" [ref=f21e568] [cursor=pointer]:
                  - /url: /life-insurance/
          - generic [ref=f21e569]:
            - paragraph [ref=f21e570]: Quick Links
            - generic [ref=f21e571]:
              - paragraph [ref=f21e572]:
                - link "About Us" [ref=f21e573] [cursor=pointer]:
                  - /url: /about-us/
              - paragraph [ref=f21e574]:
                - link "Blog" [ref=f21e575] [cursor=pointer]:
                  - /url: /blog/
              - paragraph [ref=f21e576]:
                - link "Claim" [ref=f21e577] [cursor=pointer]:
                  - /url: /raise-claim/
              - paragraph [ref=f21e578]: Policy Cancellation & Refund
              - paragraph [ref=f21e579]:
                - link "Careers" [ref=f21e580] [cursor=pointer]:
                  - /url: https://careers.turtlemint.com/jobs
              - paragraph [ref=f21e581]:
                - link "PoSP Agreement" [ref=f21e582] [cursor=pointer]:
                  - /url: /service-agreement-cum-appointment-letter-with-posp/
              - paragraph [ref=f21e583]:
                - link "Annual Returns" [ref=f21e584] [cursor=pointer]:
                  - /url: /annual-return/
              - paragraph [ref=f21e585]:
                - link "Grievance Policy" [ref=f21e586] [cursor=pointer]:
                  - /url: /grievance-redressal/
              - paragraph [ref=f21e587]:
                - link "CSR Policy" [ref=f21e588] [cursor=pointer]:
                  - /url: /corporate-social-responsibility-policy/
              - paragraph [ref=f21e589]:
                - link "ISNP TAT" [ref=f21e590] [cursor=pointer]:
                  - /url: https://cdn.turtlemintinsurance.com/wp-content/uploads/ISNP-TAT-TIB.pdf
              - paragraph [ref=f21e591]:
                - link "Branch List" [ref=f21e592] [cursor=pointer]:
                  - /url: https://cdn.turtlemintinsurance.com/wp-content/uploads/BranchList.pdf
          - generic [ref=f21e593]:
            - paragraph [ref=f21e594]: Contact
            - generic [ref=f21e595]:
              - paragraph [ref=f21e596]: "Registered & Corporate Office :"
              - paragraph [ref=f21e597]: The ORB – Sahar, 4B, 1st Floor, A Wing, Marol Village, Andheri (East), Mumbai – 400099, Maharashtra, India
              - paragraph [ref=f21e598]: For Customers
              - paragraph [ref=f21e599]:
                - link "1800 267 6010" [ref=f21e600] [cursor=pointer]:
                  - /url: tel:18002676010
              - paragraph [ref=f21e601]:
                - link "support@turtlemint.com" [ref=f21e602] [cursor=pointer]:
                  - /url: mailto:support@turtlemint.com
              - paragraph [ref=f21e603]: For Partners
              - paragraph [ref=f21e604]:
                - link "1800 266 0101" [ref=f21e605] [cursor=pointer]:
                  - /url: tel:18002660101
              - paragraph [ref=f21e606]:
                - link "pospsupport@turtlemint.com" [ref=f21e607] [cursor=pointer]:
                  - /url: mailto:pospsupport@turtlemint.com
              - paragraph [ref=f21e608]
          - generic [ref=f21e610]:
            - paragraph [ref=f21e611]: Turtlemint Insurance Broking Services Pvt Ltd
            - paragraph [ref=f21e612]:
              - link "IRDAI License No. 487" [ref=f21e613] [cursor=pointer]:
                - /url: /irda-license/
              - text: ",CIN: U66000MH2013PTC249565Composite Broker"
            - paragraph [ref=f21e614]: "Principal Officer: Vilas Gandre"
            - paragraph [ref=f21e615]:
              - link "8828802996" [ref=f21e616] [cursor=pointer]:
                - /url: tel:+918828802996
            - paragraph [ref=f21e617]: "Secured by:"
            - paragraph [ref=f21e618]
        - paragraph [ref=f21e621]: Insurance is the subject matter of the solicitation. For more details on policy terms, conditions, exclusions, limitations, please refer/read policy brochure carefully before concluding sale.
        - separator [ref=f21e622]
        - generic [ref=f21e623]:
          - paragraph [ref=f21e624]: ©2026 Turtlemint, All Rights Reserved.
          - generic [ref=f21e625]:
            - paragraph [ref=f21e626]:
              - link "Policy Statements" [ref=f21e627] [cursor=pointer]:
                - /url: /privacy/
            - paragraph [ref=f21e628]:
              - link "Terms & Conditions" [ref=f21e629] [cursor=pointer]:
                - /url: /terms/
      - generic [ref=f21e631]:
        - figure [ref=f21e632]:
          - img "Turtlemint Logo" [ref=f21e633]
        - paragraph [ref=f21e634]:
          - text: Turtlemint Insurance is a part of the
          - mark [ref=f21e635]:
            - strong [ref=f21e636]: Turtlemint Fintech Solutions Ltd.
            - text: (
            - link [ref=f21e637] [cursor=pointer]:
              - /url: https://www.turtlemint.com/
              - strong [ref=f21e638]: Turtlemint.com
            - text: )
  - img [ref=f21e644] [cursor=pointer]
  - iframe [ref=f21e647]:
    - generic [ref=f22e6]:
      - text: protected by
      - strong [ref=f22e7]: reCAPTCHA
```

# Test source

```ts
  10  |     readonly carInsuranceOptions: Locator;
  11  |     readonly CarList: Locator;
  12  |     readonly Garage: Locator;
  13  |     readonly CarInsurance: Locator;
  14  | 
  15  |     ///National
  16  |     readonly Regnum: Locator;
  17  |     readonly GetQuotes: Locator;
  18  |     readonly Errormsg: Locator;
  19  |     readonly back: Locator;
  20  |     readonly carInfotext: Locator;
  21  |     readonly QuoteWithoutCar: Locator;
  22  |     readonly CSR: Locator;
  23  |     readonly CashlessGarage: Locator;
  24  |     readonly Pune: Locator;
  25  |     readonly placeholderSearch: Locator;
  26  |     readonly GarageListNational: Locator;
  27  |     readonly GarageText: Locator;
  28  |     readonly Addons: Locator;
  29  | 
  30  | 
  31  | 
  32  |     constructor(page: Page) {
  33  |         this.page = page;
  34  | 
  35  |         this.carDrop = page.locator("//button[@aria-label='Car submenu']");
  36  |         this.carInsuranceOptions = this.page.locator(
  37  |             "xpath=//a[@href='/car-insurance/car-insurance-companies/']/following-sibling::button/following-sibling::ul//a/span"
  38  |         );
  39  |         this.CarList = this.page.locator(
  40  |             "xpath=//a[@href='/car-insurance/car-insurance-companies/']/parent::li/following-sibling::li/a/span"
  41  |         )
  42  |         this.Garage = this.page.locator(
  43  |             "xpath=//a[@href='/car-insurance/cashless-car-garages/']/following-sibling::button/following-sibling::ul//a/span"
  44  |         )
  45  |         this.CarInsurance = this.page.locator(
  46  |             "xpath=//a[@href='/car-insurance/car-insurance-companies/']"
  47  |         )
  48  |         this.Regnum = this.page.locator("//input[@id='regNumber']");
  49  |         this.GetQuotes = this.page.locator("//a[normalize-space()='Get Quotes']")
  50  |         this.Errormsg = this.page.locator("//p[text()='Enter valid registration number']");
  51  |         this.back = this.page.locator("//span[text()='Back']");
  52  |         this.carInfotext = this.page.locator("//h3[text()='Car registration information']")
  53  |         this.QuoteWithoutCar = this.page.locator("//a[@href='https://app.turtlemintinsurance.com/v2/car-insurance/car-profile/car-registration-info']");
  54  |         this.CSR = this.page.locator("#claim-settlement-ratio p");
  55  |         this.CashlessGarage = this.page.locator("//a[@title='National Car Insurance Cashless Garages']");
  56  |         this.Pune = this.page.locator("//a[@href='https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages/pune/']");
  57  |         this.GarageListNational = this.page.locator("//a[@href='https://www.turtlemintinsurance.com/car-insurance/national/cashless-garages']");
  58  |         this.GarageText = this.page.locator("//h1[text()='National Cashless Garages List']");
  59  |         this.placeholderSearch = this.page.locator('//input[@placeholder="Search your city"]');
  60  |         this.Addons = this.page.locator("//div[@id='tmAccordion-add-ons']//h3");
  61  | 
  62  | 
  63  | 
  64  |     }
  65  | 
  66  |     async CarPage() {
  67  |         await TestUtil.click(this.carDrop, 'car dropdown clicked');
  68  |         const option = await this.carInsuranceOptions.allTextContents();
  69  |         console.log('Total insurnace: ', option.length);
  70  |         console.log('Options:', option);
  71  |         expect(option.length).toBe(10);
  72  |         const list = await this.CarList.allTextContents();
  73  |         console.log("List under car dropdown: ", list.length);
  74  |         console.log('Lists:', list)
  75  |         expect(list.length).toBe(8)
  76  | 
  77  |         const garage = await this.Garage.allTextContents();
  78  |         console.log("List under cashless garage: ", garage.length);
  79  |         console.log('Lists:', garage)
  80  |         expect(garage.length).toBe(9)
  81  | 
  82  |         await TestUtil.click(this.carDrop, 'car dropdown clicked')
  83  |         await this.CarInsurance.hover();
  84  |         await this.carInsuranceOptions.filter({ hasText: 'National Car Insurance' }).click();
  85  |         console.log('National insurnace Clicked');
  86  | 
  87  |         await TestUtil.fill(this.Regnum.nth(0), 'MH-01-KJ-1927', 'Invalid number entered');
  88  |         await TestUtil.click(this.GetQuotes, 'get Quotes clicked');
  89  |         expect(this.Errormsg).toHaveText('Enter valid registration number');
  90  |         await TestUtil.fill(this.Regnum.nth(0), 'MH12UA7577', 'Entred valid Registration number');
  91  |         await TestUtil.click(this.GetQuotes, 'Get Quotes Clikced');
  92  |         expect(this.carInfotext).toBeVisible();
  93  |         await TestUtil.click(this.back, 'Back clicked');
  94  |         expect(this.QuoteWithoutCar.nth(0)).toBeVisible();
  95  |         expect(this.CSR.nth(0)).toHaveText('86%');
  96  |         console.log("National CSR : ", await this.CSR.nth(0).allTextContents());
  97  |         expect(this.CSR.nth(2)).toHaveText('94.67%');
  98  |         console.log("Industry Average CSR: ", await this.CSR.nth(2).allTextContents());
  99  | 
  100 |         await TestUtil.click(this.CashlessGarage, 'Cashless garage Clicked')
  101 |         expect(this.GarageListNational).toBeVisible();
  102 |         expect(this.placeholderSearch).toBeVisible();
  103 |         expect(this.GarageListNational).toBeVisible();
  104 |         await TestUtil.click(this.Pune.nth(1), "Pune Clicked in cashless garage");
  105 |         await this.page.waitForTimeout(2000);
  106 |         await this.page.goBack();
  107 |         await this.page.waitForTimeout(2000);
  108 |         const add = await this.Addons.allTextContents();
  109 |         console.log(" Add-Ons: ", add);
> 110 |         expect(add.length).toBe('5');
      |                            ^ Error: expect(received).toBe(expected) // Object.is equality
  111 | 
  112 | 
  113 | 
  114 | 
  115 | 
  116 | 
  117 |     }
  118 | 
  119 | }
```