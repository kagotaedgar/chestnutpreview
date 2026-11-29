// Industry-specific insurance landing pages. General education; cover availability depends on underwriting.
export const industries = [
  {
    path:'/insurance-by-industry/', parent:'/business-insurance-kenya/', label:'Insurance by Industry',
    title:'Insurance by Industry Kenya | Chestnut Insurance Agency',
    h1:'Insurance by Industry',
    desc:'Explore insurance considerations for hospitality, construction, schools and short-stay accommodation businesses in Kenya.',
    lead:'Insurance considerations for businesses with distinct operating risks. Start with your sector, then review the covers against your actual activities, contracts and assets.',
    cards:[
      ['Hotels & Hospitality','Protect premises, guests, staff, stock and revenue.','/insurance-for-hotels-kenya/'],
      ['Contractors & Construction','Cover construction projects, equipment, workers and third-party exposures.','/insurance-for-contractors-kenya/'],
      ['Schools & Colleges','Protect school property, staff, learners and day-to-day operations.','/insurance-for-schools-kenya/'],
      ['Airbnb & Short-Stay Accommodation','Protect short-stay properties, contents and guest-related exposures.','/insurance-for-airbnb-kenya/']
    ]
  },
  {
    path:'/insurance-for-airbnb-kenya/', parent:'/insurance-by-industry/', label:'Airbnb & Short-Stay Accommodation',
    title:'Airbnb & Short-Stay Insurance Kenya | Chestnut',
    h1:'Insurance for Airbnb and Short-Stay Hosts in Kenya',
    desc:'Insurance considerations for Airbnb hosts and short-stay accommodation owners in Kenya, including property, guest liability, contents and interruption.',
    lead:'Short-stay accommodation is not always the same risk as an owner-occupied home. Frequent guests, furnished units, cleaning staff, shared facilities and platform bookings can affect how insurers view the property. Disclose how the premises are used and confirm that the policy responds to short-stay activity.',
    risks:[
      ['Property and contents','Furniture, appliances, décor and guest-use items may be exposed to accidental damage, fire, theft and other insured events.'],
      ['Guest liability','Guests or visitors may allege injury or property damage during their stay.'],
      ['Use of the property','Short-stay or commercial use may not be treated the same as ordinary residential occupancy under every policy.'],
      ['Revenue interruption','An insured event may prevent bookings while repairs or reinstatement take place.'],
      ['Staff and service providers','Cleaning, maintenance and other support activities create additional exposures.']
    ],
    covers:['Property insurance suitable for the declared use','Contents and furnishings','Public liability','Business interruption or loss of rental income, where available','WIBA for eligible employees','Equipment cover where relevant'],
    info:['Property ownership or lease details','Location and construction details','Number of units and beds','Guest occupancy and booking pattern','Furniture, appliances and contents value','Cleaning and maintenance arrangements','Security and fire protection','Current policy and claims history'],
    faqs:[["Does a normal home insurance policy automatically cover Airbnb use?","Not necessarily. Short-stay hosting may be treated differently from ordinary residential occupancy. Disclose the use, guest turnover, number of units and any staff, then confirm the policy wording and insurer acceptance."],["What should a short-stay host prepare for a review?","Prepare the property location and construction details, unit and bed count, contents values, occupancy pattern, guest and staff arrangements, security and fire protection, existing policies and claims history."]],
    related:['/business-property-insurance/','/public-liability-insurance-kenya/','/wiba-insurance-kenya/','/business-insurance-kenya/']
  },
  {
    path:'/insurance-for-hotels-kenya/', parent:'/insurance-by-industry/', label:'Hotels & Hospitality',
    title:'Hotel & Hospitality Insurance Kenya | Chestnut',
    h1:'Insurance for Hotels and Hospitality Businesses in Kenya',
    desc:'Insurance solutions for hotels, lodges, restaurants and hospitality businesses in Kenya, including property, liability, employees and business interruption.',
    lead:'Hospitality businesses operate around guests, property, food, employees, equipment and changing occupancy. A suitable insurance programme should reflect the actual premises, services, assets and contractual responsibilities, not just a generic business package.',
    risks:[
      ['Property damage','Fire, water damage and other insured events can damage buildings, furniture, equipment, kitchens and stock.'],
      ['Business interruption','A major insured loss may interrupt operations and revenue while repairs or recovery take place.'],
      ['Guest and public liability','Guests, visitors and third parties may allege injury or property damage connected with the business.'],
      ['Employee exposures','Staff injuries, medical needs and employment-related obligations should be considered.'],
      ['Food, equipment and operations','Kitchen equipment, refrigeration, food handling and operational exposures may need specific consideration.']
    ],
    covers:['Property and fire insurance','Business interruption, where available and appropriately arranged','Public liability','WIBA and employee-related covers','Machinery breakdown and electronic equipment','Burglary and money','Motor and goods in transit where relevant'],
    info:['Buildings and improvements','Furniture, fixtures and equipment','Kitchen and refrigeration equipment','Stock and consumables','Payroll and employee numbers','Guest facilities and activities','Annual revenue and expected recovery period','Claims history'],
    faqs:[["Does ordinary property insurance cover hotel guests and operations?","Property cover alone may not address guest injury, staff injury, liability or interruption. Review property, liability, employee and revenue exposures together and confirm how the insurer treats your declared hotel operations."],["What should a hotel prepare for an insurance review?","Prepare property and contents values, occupancy and room count, facilities, staff and payroll, security and fire protection, current policies, claims history and any contracts or lender requirements."]],
    related:['/insurance-for-hotels-kenya/checklist/','/insurance-for-hotels-kenya/business-interruption-guide/','/business-property-insurance/','/business-property-insurance/business-interruption/','/public-liability-insurance-kenya/','/wiba-insurance-kenya/','/machinery-breakdown-insurance-kenya/']
  },
  {
    path:'/insurance-for-schools-kenya/', parent:'/insurance-by-industry/', label:'Schools & Colleges',
    title:'School Insurance Kenya | Schools & Colleges | Chestnut',
    h1:'Insurance for Schools and Colleges in Kenya',
    desc:'Insurance considerations for schools, colleges and education institutions in Kenya, including property, students, employees, vehicles and liability.',
    lead:'Schools and colleges combine buildings, learners, staff, transport, laboratories, sports, boarding facilities and events. Insurance should reflect the institution’s facilities, activities and responsibilities, with cover reviewed against actual operations.',
    risks:[
      ['Buildings and contents','Classrooms, dormitories, offices, libraries, laboratories, furniture and equipment may be exposed to insured property risks.'],
      ['Learner and visitor exposures','Activities, sports, events and premises can create injury and liability exposures.'],
      ['Employee risks','Teaching, support and other employees require consideration of work injury and benefits arrangements.'],
      ['Transport','School buses and other vehicles create motor and passenger-related exposures.'],
      ['Business interruption','A significant insured loss can affect the institution’s ability to operate.']
    ],
    covers:['Property and fire','Public liability','WIBA and employee covers','Group medical and group life where appropriate','Motor fleet','Personal accident or student-related covers where available','Electronic equipment','Business interruption where applicable'],
    info:['Buildings and facilities','Boarding and dining facilities','Laboratories and specialist equipment','Student numbers and activities','Staff numbers and payroll','Vehicles and transport arrangements','Sports, events and excursions','Claims history'],
    related:['/business-property-insurance/','/public-liability-insurance-kenya/','/wiba-insurance-kenya/','/medical-insurance-kenya/group/','/group-life-insurance-kenya/','/motor-insurance-kenya/commercial-fleet/']
  },
  {
    path:'/insurance-for-contractors-kenya/', parent:'/insurance-by-industry/', label:'Contractors & Construction',
    title:'Contractor Insurance Kenya | Chestnut Insurance Agency',
    h1:'Insurance for Contractors and Construction Companies in Kenya',
    desc:'Insurance for contractors, builders and construction projects in Kenya: Contractors All Risks, plant, liability, WIBA and project-specific exposures.',
    lead:'Construction projects bring together people, machinery, materials, temporary works, contracts and third-party property. Insurance requirements vary by project and contract, so cover should be reviewed against scope of works, project value, duration and responsibilities.',
    risks:[
      ['Project damage','Unexpected damage to works, materials or temporary works may affect completion and project costs.'],
      ['Third-party injury or damage','Construction activity can affect neighbouring property, pedestrians, visitors and other contractors.'],
      ['Plant and equipment','Owned, leased or hired plant and machinery may be exposed to damage, theft or breakdown.'],
      ['Worker injury','Worker injury exposures and statutory obligations require attention.'],
      ['Contract requirements','Clients may require specified covers, limits, endorsements or evidence before work starts.']
    ],
    covers:['Contractors All Risks','Erection All Risks where applicable','Public liability','WIBA','Employers liability where required','Contractors plant and machinery','Machinery breakdown','Motor and goods in transit'],
    info:['Contract and scope of works','Project location and duration','Contract price and materials values','Existing structures and adjacent property','Plant and equipment details','Worker numbers and subcontractors','Client insurance requirements','Claims history'],
    faqs:[["What insurance may a construction contractor need?","Depending on the contract and project, discuss contractors all risks, plant and machinery, WIBA, public liability, motor and goods in transit. Contract conditions, site details and the work scope determine the appropriate covers and limits."],["What information is needed for a construction insurance quotation?","Prepare the contract value, project duration, scope of works, site location, contractor and subcontractor details, plant list, workforce and payroll, third-party exposures, existing cover and contract insurance clauses."]],
    related:['/insurance-for-contractors-kenya/tender-checklist/','/contractors-all-risks-insurance-kenya/','/contractors-plant-machinery-insurance-kenya/','/engineering-insurance-kenya/','/wiba-insurance-kenya/','/public-liability-insurance-kenya/']
  }
];
