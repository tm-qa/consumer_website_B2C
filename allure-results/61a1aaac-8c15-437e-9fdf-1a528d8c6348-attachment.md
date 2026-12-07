# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CarRedirection.spec.ts >> Car validation
- Location: tests/CarRedirection.spec.ts:10:1

# Error details

```
Error: locator.hover: Error: strict mode violation: locator('//a[@href=\'/car-insurance/car-insurance-companies/\']/following-sibling::button/following-sibling::ul//a/span') resolved to 10 elements:
    1) <span class="wp-block-navigation-item__label">National Car Insurance</span> aka getByText('National Car Insurance')
    2) <span class="wp-block-navigation-item__label">HDFC ERGO Car Insurance</span> aka getByText('HDFC ERGO Car Insurance')
    3) <span class="wp-block-navigation-item__label">New India Assurance Car Insurance</span> aka getByText('New India Assurance Car')
    4) <span class="wp-block-navigation-item__label">Bajaj Car Insurance</span> aka getByText('Bajaj Car Insurance')
    5) <span class="wp-block-navigation-item__label">TATA AIG Car Insurance</span> aka getByText('TATA AIG Car Insurance')
    6) <span class="wp-block-navigation-item__label">ICICI Lombard Car Insurance</span> aka getByText('ICICI Lombard Car Insurance')
    7) <span class="wp-block-navigation-item__label">United India Car Insurance</span> aka getByText('United India Car Insurance')
    8) <span class="wp-block-navigation-item__label">Royal Sundaram Car Insurance</span> aka getByText('Royal Sundaram Car Insurance')
    9) <span class="wp-block-navigation-item__label">Cholamandalam Car Insurance</span> aka getByText('Cholamandalam Car Insurance')
    10) <span class="wp-block-navigation-item__label">IFFCO Tokio Car Insurance</span> aka getByText('IFFCO Tokio Car Insurance')

Call log:
  - waiting for locator('//a[@href=\'/car-insurance/car-insurance-companies/\']/following-sibling::button/following-sibling::ul//a/span')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - banner [ref=e3]:
      - generic [ref=e5]:
        - link [ref=e7] [cursor=pointer]:
          - /url: https://www.turtlemintinsurance.com/
          - img "Turtlemint Insurance" [ref=e8]
        - generic [ref=e9]:
          - navigation "Primary Header Menu" [ref=e11]:
            - list "Primary Header Menu" [ref=e12]:
              - listitem [ref=e13]:
                - link "Car" [ref=e14] [cursor=pointer]:
                  - /url: /car-insurance/
                - button "Car submenu" [active] [ref=e15] [cursor=pointer]
                - list [ref=e17]:
                  - listitem [ref=e18]:
                    - list [ref=e19]:
                      - listitem [ref=e20]:
                        - link "Car Insurance Companies" [ref=e21] [cursor=pointer]:
                          - /url: /car-insurance/car-insurance-companies/
                        - button "Car Insurance Companies submenu" [ref=e22] [cursor=pointer]
                      - listitem [ref=e24]:
                        - link "Third-Party" [ref=e25] [cursor=pointer]:
                          - /url: /car-insurance/third-party-car-insurance/
                      - listitem [ref=e26]:
                        - link "Comprehensive" [ref=e27] [cursor=pointer]:
                          - /url: /car-insurance/comprehensive-car-insurance/
                      - listitem [ref=e28]:
                        - link "Own Damage" [ref=e29] [cursor=pointer]:
                          - /url: /car-insurance/articles/standalone-own-damage-insurance/
                      - listitem [ref=e30]:
                        - link "Zero Depreciation" [ref=e31] [cursor=pointer]:
                          - /url: /car-insurance/zero-depreciation-car-insurance/
                      - listitem [ref=e32]:
                        - link "Compare Car Insurance" [ref=e33] [cursor=pointer]:
                          - /url: /car-insurance/
                      - listitem [ref=e34]:
                        - link "Cashless Garage" [ref=e35] [cursor=pointer]:
                          - /url: /car-insurance/cashless-car-garages/
                        - button "Cashless Garage submenu" [ref=e36] [cursor=pointer]
                      - listitem [ref=e38]:
                        - link "Car Insurance Claim Process" [ref=e39] [cursor=pointer]:
                          - /url: /car-insurance/car-insurance-claims/
                      - listitem [ref=e40]:
                        - link "Blogs" [ref=e41] [cursor=pointer]:
                          - /url: /category/car-insurance/
              - listitem [ref=e42]:
                - link "Bike" [ref=e43] [cursor=pointer]:
                  - /url: /bike-insurance/
                - button "Bike submenu" [ref=e44] [cursor=pointer]
              - listitem [ref=e46]:
                - link "Health" [ref=e47] [cursor=pointer]:
                  - /url: /health-insurance/
                - button "Health submenu" [ref=e48] [cursor=pointer]
              - listitem [ref=e50]:
                - link "Life" [ref=e51] [cursor=pointer]:
                  - /url: /life-insurance/
                - button "Life submenu" [ref=e52] [cursor=pointer]
          - navigation "Header Mobile Bottom" [ref=e55]:
            - list "Header Mobile Bottom" [ref=e56]:
              - listitem [ref=e57]:
                - link "Raise A Claim" [ref=e58] [cursor=pointer]:
                  - /url: /raise-claim/
            - link "Become A PoSP With Us" [ref=e61] [cursor=pointer]:
              - /url: https://turtlemintpro.onelink.me/vFlk/1aae1fe7
    - generic [ref=e62]:
      - generic [ref=e63]:
        - heading "Insurance made simple with right experts and smart tech" [level=1] [ref=e65]:
          - text: Insurance
          - strong [ref=e66]:
            - mark [ref=e67]: made simple
          - generic [ref=e68]: with right experts and smart tech
        - generic [ref=e69]:
          - paragraph [ref=e70]: Get a quote or compare
          - generic [ref=e71]:
            - link "Bike" [ref=e72] [cursor=pointer]:
              - /url: https://app.turtlemintinsurance.com/v2/two-wheeler-insurance/two-wheeler-profile/tw-registration-info
            - link "Car" [ref=e75] [cursor=pointer]:
              - /url: https://app.turtlemintinsurance.com/v2/car-insurance/car-profile/car-registration-info
            - link "Health" [ref=e78] [cursor=pointer]:
              - /url: https://app.turtlemintinsurance.com/health-insurance/health-profile/profile-gender
            - link "Term" [ref=e81] [cursor=pointer]:
              - /url: https://app.turtlemintinsurance.com/life-insurance/profile/term/about-insured?_gl=1*i5egr*_ga*NDIyNzM3ODcuMTY5MTY3MDI5OQ..*_ga_RKQFLJSGZQ*MTY5MTY3MDI5OC4xLjEuMTY5MTY3MDQ5NC41NC4wLjA.
            - link "Investment Tax Planning" [ref=e84] [cursor=pointer]:
              - /url: https://app.turtlemintinsurance.com/life-insurance/profile/investment-planning/about-insured?_gl=1*t05nbk*_ga*MTc4MTQ0NTMzNi4xNjkxMTMwMTU4*_ga_RKQFLJSGZQ*MTY5MTE0NzI5Mi42LjEuMTY5MTE0Nzg0MC41MS4wLjA.
            - link "Saving For Child" [ref=e87] [cursor=pointer]:
              - /url: https://app.turtlemintinsurance.com/life-insurance/profile/saving-for-child/about-insured?_gl=1*umig96*_ga*MTc4MTQ0NTMzNi4xNjkxMTMwMTU4*_ga_RKQFLJSGZQ*MTY5MTE0NzI5Mi42LjEuMTY5MTE0Nzg0MC41MS4wLjA.
            - link "Pension & Retirement" [ref=e90] [cursor=pointer]:
              - /url: https://app.turtlemintinsurance.com/life-insurance/profile/retirement/about-insured?_gl=1*umig96*_ga*MTc4MTQ0NTMzNi4xNjkxMTMwMTU4*_ga_RKQFLJSGZQ*MTY5MTE0NzI5Mi42LjEuMTY5MTE0Nzg0MC41MS4wLjA.
      - generic [ref=e93]:
        - heading [level=2] [ref=e94]:
          - text: Why
          - mark [ref=e95]: Turtlemint Insurance?
        - generic [ref=e96]:
          - generic [ref=e97]:
            - paragraph [ref=e99]: 4.3 Lakh+
            - paragraph [ref=e100]: TRAINED INSURANCE ADVISORS
          - generic [ref=e101]:
            - paragraph [ref=e103]: 1.2 Crore+
            - paragraph [ref=e104]: HAPPY CUSTOMERS
          - generic [ref=e105]:
            - paragraph [ref=e107]: 42+
            - paragraph [ref=e108]: INSURANCE PARTNERS
          - generic [ref=e109]:
            - paragraph [ref=e111]: 1 Crore+
            - paragraph [ref=e112]: POLICIES SOLD
      - generic [ref=e113]:
        - heading [level=2] [ref=e114]:
          - mark [ref=e115]: Turtlemint
          - mark [ref=e116]: Insurance
          - text: With You On Every Step
        - generic [ref=e117]:
          - generic [ref=e118]:
            - paragraph [ref=e119]: "1"
            - paragraph [ref=e120]:
              - strong [ref=e121]: Choosing Right Policy
            - paragraph [ref=e123]: Compare Quotes From 45+ Insurers
            - link "Compare Quotes" [ref=e125] [cursor=pointer]:
              - /url: "#get-quote"
          - generic [ref=e126]:
            - paragraph [ref=e127]: "2"
            - paragraph [ref=e128]:
              - strong [ref=e129]: Filling The Application
            - paragraph [ref=e131]: Get Free Advise And Application Assistance
            - generic [ref=e132]: Connect With Our Experts
          - generic [ref=e134]:
            - paragraph [ref=e135]: "3"
            - paragraph [ref=e136]:
              - strong [ref=e137]: Claims And Renewals
            - paragraph [ref=e139]: Hassle-free Claim Assistance
            - link "Download App" [ref=e141] [cursor=pointer]:
              - /url: https://turtlemint.onelink.me/b9Hg/0hkazw9s
      - paragraph
      - generic [ref=e142]:
        - heading [level=2] [ref=e143]:
          - text: Types Of
          - mark [ref=e144]: Insurance
          - text: Products
        - generic [ref=e145]:
          - tablist [ref=e146]:
            - tab "Bike" [selected] [ref=e147] [cursor=pointer]
            - tab "Car" [ref=e148] [cursor=pointer]
            - tab "Health" [ref=e149] [cursor=pointer]
            - tab "Life" [ref=e150] [cursor=pointer]
          - tabpanel "Bike" [ref=e152]:
            - generic [ref=e153]:
              - link "Third Party" [ref=e154] [cursor=pointer]:
                - /url: https://www.turtlemintinsurance.com/bike-insurance/third-party-bike-insurance/
              - link "Comprehensive" [ref=e157] [cursor=pointer]:
                - /url: https://www.turtlemintinsurance.com/bike-insurance/comprehensive-bike-insurance/
              - link "Own Damage" [ref=e160] [cursor=pointer]:
                - /url: https://www.turtlemintinsurance.com/bike-insurance/standalone-own-damage-bike-insurance/
            - paragraph [ref=e163]:
              - link "Learn More About Bike" [ref=e164] [cursor=pointer]:
                - /url: https://www.turtlemintinsurance.com/bike-insurance/
      - paragraph
      - paragraph
      - generic [ref=e167]:
        - heading "Our Partners" [level=2] [ref=e168]
        - generic [ref=e169]:
          - tablist [ref=e170]:
            - tab "Bike" [selected] [ref=e171] [cursor=pointer]
            - tab "Car" [ref=e172] [cursor=pointer]
            - tab "Health" [ref=e173] [cursor=pointer]
            - tab "Life" [ref=e174] [cursor=pointer]
          - tabpanel "Bike" [ref=e176]:
            - generic [ref=e177]:
              - link [ref=e180] [cursor=pointer]:
                - /url: https://www.turtlemintinsurance.com/bike-insurance/bajaj-general-two-wheeler-insurance/
                - img "Bajaj Bike Insurance Logo" [ref=e181]
              - link [ref=e184] [cursor=pointer]:
                - /url: https://www.turtlemintinsurance.com/bike-insurance/hdfc-ergo-two-wheeler-insurance/
                - img "HDFC ERGO Bike Insurance Logo" [ref=e185]
              - link [ref=e188] [cursor=pointer]:
                - /url: https://www.turtlemintinsurance.com/bike-insurance/icici-lombard-two-wheeler-insurance/
                - img "ICICI Lombard Bike Insurance Logo" [ref=e189]
              - link [ref=e192] [cursor=pointer]:
                - /url: https://www.turtlemintinsurance.com/bike-insurance/iffco-tokio-two-wheeler-insurance/
                - img "IFFCO Tokio Bike Insurance Logo" [ref=e193]
              - link [ref=e196] [cursor=pointer]:
                - /url: https://www.turtlemintinsurance.com/bike-insurance/indusind-two-wheeler-insurance/
                - img "IndusInd Bike Insurance Logo" [ref=e197]
              - link [ref=e200] [cursor=pointer]:
                - /url: https://www.turtlemintinsurance.com/bike-insurance/national-two-wheeler-insurance/
                - img "National Bike Insurance Logo" [ref=e201]
              - link [ref=e204] [cursor=pointer]:
                - /url: https://www.turtlemintinsurance.com/bike-insurance/new-india-assurance-two-wheeler-insurance/
                - img "New India Assurance Bike Insurance Logo" [ref=e205]
              - link [ref=e208] [cursor=pointer]:
                - /url: https://www.turtlemintinsurance.com/bike-insurance/oriental-two-wheeler-insurance/
                - img "Oriental Bike Insurance Logo" [ref=e209]
              - link [ref=e212] [cursor=pointer]:
                - /url: https://www.turtlemintinsurance.com/bike-insurance/tata-aig-two-wheeler-insurance/
                - img "TATA AIG Bike Insurance Logo" [ref=e213]
              - link [ref=e216] [cursor=pointer]:
                - /url: https://www.turtlemintinsurance.com/bike-insurance/united-india-two-wheeler-insurance/
                - img "United India Bike Insurance Logo" [ref=e217]
      - paragraph
      - generic [ref=e219]:
        - heading [level=2] [ref=e221]:
          - text: Get
          - mark [ref=e222]: Free Advice
          - text: From Our
          - mark [ref=e223]: Certified Insurance Advisors
        - generic [ref=e225]:
          - paragraph
          - generic [ref=e227]:
            - generic [ref=e230]:
              - generic "Life Insurance" [ref=e231]: Life
              - generic "Car Insurance" [ref=e235]: Car
              - generic "Bike Insurance" [ref=e239]: Bike
              - generic "Health Insurance" [ref=e243]: Health
            - button "Find Nearby Advisor" [ref=e248] [cursor=pointer]
          - paragraph
      - generic [ref=e249]:
        - heading [level=2] [ref=e250]:
          - text: Manage All Policies In
          - mark [ref=e251]: One Place!
        - figure [ref=e252]
        - figure [ref=e253]:
          - link [ref=e254] [cursor=pointer]:
            - /url: https://turtlemint.onelink.me/b9Hg/5g3sm4zf
      - generic [ref=e255]:
        - heading [level=2] [ref=e256]:
          - text: Our
          - mark [ref=e257]: Customers
          - text: Love Us
        - generic [ref=e258]:
          - generic [ref=e260]:
            - tabpanel [ref=e261]:
              - paragraph [ref=e262]:
                - emphasis [ref=e263]:
                  - text: Thanks to
                  - strong [ref=e264]: Turtlemint’s
                  - text: online platform buying insurance has become simple. I bought and renewed my policies hassle-free through
                  - strong [ref=e265]: Turtlemint
                  - text: within minutes!
              - paragraph [ref=e266]: Ajay
            - tabpanel [aria-hidden] [ref=e267]:
              - paragraph [ref=e268]:
                - emphasis [ref=e269]:
                  - text: I never knew making insurance claims would be so simple. I thank the
                  - strong [ref=e270]: Turtlemint
                  - text: team for their excellent assistance in claim settlement
                - text: .
              - paragraph [ref=e271]: Abdul
            - tabpanel [aria-hidden] [ref=e272]:
              - paragraph [ref=e273]:
                - emphasis [ref=e274]:
                  - strong [ref=e275]: Turtlemint’s
                  - text: personalised assistance helped me solve my doubts and find the most suitable policy. Thank you
                  - strong [ref=e276]: Turtlemint
                  - text: for simplifying insurance
                - text: .
              - paragraph [ref=e277]: Mihir
            - tabpanel [aria-hidden] [ref=e278]:
              - paragraph [ref=e279]:
                - emphasis [ref=e280]:
                  - text: One platform, multiple insurers. Thank you
                  - strong [ref=e281]: Turtlemint
                  - text: for allowing me to compare the best plans to buy the most suitable policy with ease
                - text: .
              - paragraph [ref=e282]: Anupama
          - tablist [ref=e283]:
            - tab "1 of 4" [selected] [ref=e284] [cursor=pointer]: "1"
            - tab "2 of 4" [ref=e285] [cursor=pointer]: "2"
            - tab "3 of 4" [ref=e286] [cursor=pointer]: "3"
            - tab "4 of 4" [ref=e287] [cursor=pointer]: "4"
      - paragraph
      - generic [ref=e289]:
        - heading "Insurance Blogs" [level=2] [ref=e290]
        - generic [ref=e291]:
          - tablist [ref=e292]:
            - tab "Bike" [selected] [ref=e293] [cursor=pointer]
            - tab "Car" [ref=e294] [cursor=pointer]
            - tab "Health" [ref=e295] [cursor=pointer]
            - tab "Life" [ref=e296] [cursor=pointer]
          - tabpanel "Bike" [ref=e298]:
            - generic [ref=e299]:
              - link "Two-Wheeler Renewal is Not only Easy but is also the Right Thing to Do! Two-Wheeler Renewal is Not only Easy but is also the Right Thing to Do! Two-wheelers are the most convenient modes of transport, especially in a country like India where traffic jams are the norm and the roads are not in the best shape. If you have not renewed your… Rupanjali Mitra Basu | Sep 28, 2021" [ref=e301] [cursor=pointer]:
                - /url: https://www.turtlemintinsurance.com/two-wheeler-insurance/articles/two-wheeler-renewal-is-not-only-easy-but-is-also-the-right-thing-to-do/
                - img "Two-Wheeler Renewal is Not only Easy but is also the Right Thing to Do!" [ref=e303]
                - paragraph [ref=e304]: Two-Wheeler Renewal is Not only Easy but is also the Right Thing to Do!
                - paragraph [ref=e305]: Two-wheelers are the most convenient modes of transport, especially in a country like India where traffic jams are the norm and the roads are not in the best shape. If you have not renewed your…
                - generic [ref=e306]:
                  - paragraph [ref=e307]: Rupanjali Mitra Basu
                  - generic [ref=e308]: "|"
                  - paragraph [ref=e309]: Sep 28, 2021
              - link "What is IDV in Bike Insurance & Factors Affecting your Bike Insurance IDV? What is IDV in Bike Insurance & Factors Affecting your Bike Insurance IDV? What’s Inside IDV in Two Wheeler Insurance Understanding the Rate of Depreciation on Two Wheeler 4 Factors affecting the Two Wheeler IDV 1. Age of the Two Wheeler 2. The Make, Model… Rupanjali Mitra Basu | May 10, 2021" [ref=e311] [cursor=pointer]:
                - /url: https://www.turtlemintinsurance.com/two-wheeler-insurance/articles/what-factors-affect-your-bike-insurance-idv/
                - img "What is IDV in Bike Insurance & Factors Affecting your Bike Insurance IDV?" [ref=e313]
                - paragraph [ref=e314]: What is IDV in Bike Insurance & Factors Affecting your Bike Insurance IDV?
                - paragraph [ref=e315]: What’s Inside IDV in Two Wheeler Insurance Understanding the Rate of Depreciation on Two Wheeler 4 Factors affecting the Two Wheeler IDV 1. Age of the Two Wheeler 2. The Make, Model…
                - generic [ref=e316]:
                  - paragraph [ref=e317]: Rupanjali Mitra Basu
                  - generic [ref=e318]: "|"
                  - paragraph [ref=e319]: May 10, 2021
              - link "How to Re-Register a Vehicle in India? How to Re-Register a Vehicle in India? Registration is a process of registering the vehicle in some specific person’s name. This is done at the time of purchase of the vehicle. Without a valid vehicle registration, it is illegal to ply… Ankita Sejpal | Oct 28, 2020" [ref=e321] [cursor=pointer]:
                - /url: https://www.turtlemintinsurance.com/two-wheeler-insurance/articles/how-to-re-register-a-vehicle-in-india/
                - img "How to Re-Register a Vehicle in India?" [ref=e323]
                - paragraph [ref=e324]: How to Re-Register a Vehicle in India?
                - paragraph [ref=e325]: Registration is a process of registering the vehicle in some specific person’s name. This is done at the time of purchase of the vehicle. Without a valid vehicle registration, it is illegal to ply…
                - generic [ref=e326]:
                  - paragraph [ref=e327]: Ankita Sejpal
                  - generic [ref=e328]: "|"
                  - paragraph [ref=e329]: Oct 28, 2020
              - link "Complete Information on How to Transfer Two-Wheeler Ownership Complete Information on How to Transfer Two-Wheeler Ownership Buying a second-hand bike is quite common in today’s age. A second-hand bike is more affordable and it also fulfils your conveyance needs. That is why the used vehicle market is growing as… Ankita Sejpal | Oct 09, 2020" [ref=e331] [cursor=pointer]:
                - /url: https://www.turtlemintinsurance.com/two-wheeler-insurance/articles/complete-information-on-how-to-transfer-two-wheeler-ownership/
                - img "Complete Information on How to Transfer Two-Wheeler Ownership" [ref=e333]
                - paragraph [ref=e334]: Complete Information on How to Transfer Two-Wheeler Ownership
                - paragraph [ref=e335]: Buying a second-hand bike is quite common in today’s age. A second-hand bike is more affordable and it also fulfils your conveyance needs. That is why the used vehicle market is growing as…
                - generic [ref=e336]:
                  - paragraph [ref=e337]: Ankita Sejpal
                  - generic [ref=e338]: "|"
                  - paragraph [ref=e339]: Oct 09, 2020
            - button [ref=e340]:
              - link "View More" [ref=e341] [cursor=pointer]:
                - /url: https://www.turtlemintinsurance.com/category/two-wheeler-insurance/
      - paragraph
      - generic [ref=e343]:
        - heading [level=2] [ref=e344]:
          - text: Join India’s
          - mark [ref=e345]: Largest Advisor Network
        - link "Become A POSP With Us" [ref=e348] [cursor=pointer]:
          - /url: https://turtlemintpro.onelink.me/vFlk/1aae1fe7
    - contentinfo [ref=e349]:
      - generic [ref=e351]:
        - generic [ref=e352]:
          - generic [ref=e353]:
            - link [ref=e355] [cursor=pointer]:
              - /url: https://www.turtlemintinsurance.com/
              - img "Turtlemint Insurance" [ref=e356]
            - list [ref=e357]:
              - listitem [ref=e358]:
                - link "Twitter" [ref=e359] [cursor=pointer]:
                  - /url: https://twitter.com/helloturtlemint
              - listitem [ref=e361]:
                - link "Instagram" [ref=e362] [cursor=pointer]:
                  - /url: https://www.instagram.com/turtlemint.insurance/
              - listitem [ref=e364]:
                - link "Facebook" [ref=e365] [cursor=pointer]:
                  - /url: https://www.facebook.com/turtlemint.insurance/
              - listitem [ref=e367]:
                - link "Linkedin" [ref=e368] [cursor=pointer]:
                  - /url: https://in.linkedin.com/company/turtlemint
              - listitem [ref=e370]:
                - link "Youtube" [ref=e371] [cursor=pointer]:
                  - /url: https://www.youtube.com/c/InsuranceGyan
          - generic [ref=e373]:
            - paragraph [ref=e374]: Get Insured
            - generic [ref=e375]:
              - paragraph [ref=e376]:
                - link "Car Insurance" [ref=e377] [cursor=pointer]:
                  - /url: /car-insurance/
              - paragraph [ref=e378]:
                - link:
                  - /url: /two-wheeler-insurance
                - link "Bike Insurance" [ref=e379] [cursor=pointer]:
                  - /url: /bike-insurance/
              - paragraph [ref=e380]:
                - link:
                  - /url: /car-insurance
                - link "Health Insurance" [ref=e381] [cursor=pointer]:
                  - /url: /health-insurance/
              - paragraph [ref=e382]:
                - link:
                  - /url: /two-wheeler-insurance
                - link "Life Insurance" [ref=e383] [cursor=pointer]:
                  - /url: /life-insurance/
          - generic [ref=e384]:
            - paragraph [ref=e385]: Quick Links
            - generic [ref=e386]:
              - paragraph [ref=e387]:
                - link "About Us" [ref=e388] [cursor=pointer]:
                  - /url: /about-us/
              - paragraph [ref=e389]:
                - link "Blog" [ref=e390] [cursor=pointer]:
                  - /url: /blog/
              - paragraph [ref=e391]:
                - link "Claim" [ref=e392] [cursor=pointer]:
                  - /url: /raise-claim/
              - paragraph [ref=e393]: Policy Cancellation & Refund
              - paragraph [ref=e394]:
                - link "Careers" [ref=e395] [cursor=pointer]:
                  - /url: https://careers.turtlemint.com/jobs
              - paragraph [ref=e396]:
                - link "PoSP Agreement" [ref=e397] [cursor=pointer]:
                  - /url: /service-agreement-cum-appointment-letter-with-posp/
              - paragraph [ref=e398]:
                - link "Annual Returns" [ref=e399] [cursor=pointer]:
                  - /url: /annual-return/
              - paragraph [ref=e400]:
                - link "Grievance Policy" [ref=e401] [cursor=pointer]:
                  - /url: /grievance-redressal/
              - paragraph [ref=e402]:
                - link "CSR Policy" [ref=e403] [cursor=pointer]:
                  - /url: /corporate-social-responsibility-policy/
              - paragraph [ref=e404]:
                - link "ISNP TAT" [ref=e405] [cursor=pointer]:
                  - /url: https://cdn.turtlemintinsurance.com/wp-content/uploads/ISNP-TAT-TIB.pdf
              - paragraph [ref=e406]:
                - link "Branch List" [ref=e407] [cursor=pointer]:
                  - /url: https://cdn.turtlemintinsurance.com/wp-content/uploads/BranchList.pdf
          - generic [ref=e408]:
            - paragraph [ref=e409]: Contact
            - generic [ref=e410]:
              - paragraph [ref=e411]: "Registered & Corporate Office :"
              - paragraph [ref=e412]: The ORB – Sahar, 4B, 1st Floor, A Wing, Marol Village, Andheri (East), Mumbai – 400099, Maharashtra, India
              - paragraph [ref=e413]: For Customers
              - paragraph [ref=e414]:
                - link "1800 267 6010" [ref=e415] [cursor=pointer]:
                  - /url: tel:18002676010
              - paragraph [ref=e416]:
                - link "support@turtlemint.com" [ref=e417] [cursor=pointer]:
                  - /url: mailto:support@turtlemint.com
              - paragraph [ref=e418]: For Partners
              - paragraph [ref=e419]:
                - link "1800 266 0101" [ref=e420] [cursor=pointer]:
                  - /url: tel:18002660101
              - paragraph [ref=e421]:
                - link "pospsupport@turtlemint.com" [ref=e422] [cursor=pointer]:
                  - /url: mailto:pospsupport@turtlemint.com
              - paragraph [ref=e423]
          - generic [ref=e425]:
            - paragraph [ref=e426]: Turtlemint Insurance Broking Services Pvt Ltd
            - paragraph [ref=e427]:
              - link "IRDAI License No. 487" [ref=e428] [cursor=pointer]:
                - /url: /irda-license/
              - text: ",CIN: U66000MH2013PTC249565Composite Broker"
            - paragraph [ref=e429]: "Principal Officer: Vilas Gandre"
            - paragraph [ref=e430]:
              - link "8828802996" [ref=e431] [cursor=pointer]:
                - /url: tel:+918828802996
            - paragraph [ref=e432]: "Secured by:"
            - paragraph [ref=e433]
        - paragraph [ref=e436]: Insurance is the subject matter of the solicitation. For more details on policy terms, conditions, exclusions, limitations, please refer/read policy brochure carefully before concluding sale.
        - separator [ref=e437]
        - generic [ref=e438]:
          - paragraph [ref=e439]: ©2026 Turtlemint, All Rights Reserved.
          - generic [ref=e440]:
            - paragraph [ref=e441]:
              - link "Policy Statements" [ref=e442] [cursor=pointer]:
                - /url: /privacy/
            - paragraph [ref=e443]:
              - link "Terms & Conditions" [ref=e444] [cursor=pointer]:
                - /url: /terms/
      - generic [ref=e446]:
        - figure [ref=e447]:
          - img "Turtlemint Logo" [ref=e448]
        - paragraph [ref=e449]:
          - text: Turtlemint Insurance is a part of the
          - mark [ref=e450]:
            - strong [ref=e451]: Turtlemint Fintech Solutions Ltd.
            - text: (
            - link [ref=e452] [cursor=pointer]:
              - /url: https://www.turtlemint.com/
              - strong [ref=e453]: Turtlemint.com
            - text: )
  - img [ref=e459] [cursor=pointer]
  - iframe [ref=e462]:
    - generic [ref=f1e6]:
      - text: protected by
      - strong [ref=f1e7]: reCAPTCHA
```

# Test source

```ts
  1  | import { Page, Locator, expect } from "@playwright/test";
  2  | import { TestUtil } from "../Utils/TestUtil.page";
  3  | 
  4  | export class Car {
  5  | 
  6  |     readonly page: Page;
  7  | 
  8  |     readonly carDrop: Locator;
  9  |     readonly carInsuranceOptions: Locator;
  10 |     readonly CarList : Locator;
  11 |     readonly Garage : Locator;
  12 |     readonly CarInsurance:Locator;
  13 | 
  14 | 
  15 |     constructor(page: Page) {
  16 |         this.page = page;
  17 | 
  18 |         this.carDrop = page.locator("//button[@aria-label='Car submenu']");
  19 |         this.carInsuranceOptions = this.page.locator(
  20 |             "xpath=//a[@href='/car-insurance/car-insurance-companies/']/following-sibling::button/following-sibling::ul//a/span"
  21 |         );
  22 |         this.CarList = this.page.locator(
  23 |            "xpath=//a[@href='/car-insurance/car-insurance-companies/']/parent::li/following-sibling::li/a/span"
  24 |         )
  25 |         this.Garage = this.page.locator(
  26 |             "xpath=//a[@href='/car-insurance/cashless-car-garages/']/following-sibling::button/following-sibling::ul//a/span"
  27 |         )
  28 |         this.CarInsurance = this.page.locator(
  29 |             "xpath=//a[@href='/car-insurance/car-insurance-companies/']"
  30 |         )
  31 |     }
  32 | 
  33 |     async CarPage() {
  34 |         await TestUtil.click(this.carDrop, 'car dropdown clicked');
  35 |         const option = await this.carInsuranceOptions.allTextContents();
  36 |         console.log('Total insurnace: ', option.length);
  37 |         console.log('Options:', option);
  38 |         expect(option.length).toBe(10);
  39 |         const list = await this.CarList.allTextContents();
  40 |         console.log("List under car dropdown: ",list.length);
  41 |         console.log('Lists:',list)
  42 |         expect(list.length).toBe(8)
  43 | 
  44 |         const garage = await this.Garage.allTextContents();
  45 |         console.log("List under cashless garage: ",garage.length);
  46 |         console.log('Lists:',garage)
  47 |         expect(garage.length).toBe(9)
  48 | 
  49 |         await TestUtil.click(this.carDrop,'car dropdown clicked')
> 50 |         await this.carInsuranceOptions.hover();
     |                                        ^ Error: locator.hover: Error: strict mode violation: locator('//a[@href=\'/car-insurance/car-insurance-companies/\']/following-sibling::button/following-sibling::ul//a/span') resolved to 10 elements:
  51 |         await this.carInsuranceOptions.filter({hasText: 'National Car Insurance'}).click();
  52 |         console.log('National insurnace Clicked');
  53 | 
  54 |     }
  55 | 
  56 | }
```