export const GENERATED_ASSETS = {
  heroSolarRooftop: '/src/assets/images/hero_solar_rooftop_1796599350555.jpg',
  residentialSolar: '/src/assets/images/segment_residential_solar_1796599350999.jpg',
  commercialSolar: '/src/assets/images/segment_commercial_solar_1796599351008.jpg',
  industrialSolar: '/src/assets/images/segment_industrial_solar_1796599350656.jpg',
  agriculturalSolar: '/src/assets/images/segment_agriculture_solar_1796599352040.jpg',
  solutionSolarSystem: '/src/assets/images/solution_solar_system_1796599352567.jpg',
  founderPortrait: '/src/assets/images/anand_yadav_portrait.png',
} as const;

export interface CustomerSegment {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  to: string;
  image: string;
  imageAlt: string;
}

export const CUSTOMER_SEGMENTS: CustomerSegment[] = [
  {
    id: 'home',
    title: 'Solar for Home',
    description:
      'Residential solar solutions for independent houses, villas, apartments and rooftops.',
    ctaLabel: 'Explore Residential Solar',
    to: '/industries/housing',
    image: GENERATED_ASSETS.residentialSolar,
    imageAlt: 'Modern independent residential villa rooftop equipped with solar panels in sunlight',
  },
  {
    id: 'business',
    title: 'Solar for Business',
    description:
      'Commercial solar solutions for offices, shops, restaurants and businesses.',
    ctaLabel: 'Explore Commercial Solar',
    to: '/industries/commercial-buildings',
    image: GENERATED_ASSETS.commercialSolar,
    imageAlt: 'Contemporary commercial office building rooftop with structured solar PV arrays',
  },
  {
    id: 'industry',
    title: 'Solar for Industry',
    description:
      'Scalable solar solutions for factories and industrial facilities.',
    ctaLabel: 'Explore Industrial Solar',
    to: '/industries/manufacturing',
    image: GENERATED_ASSETS.industrialSolar,
    imageAlt: 'Large industrial factory roof outfitted with high-capacity solar photovoltaic panels',
  },
  {
    id: 'agriculture',
    title: 'Solar for Agriculture',
    description:
      'Solar energy solutions for agricultural requirements.',
    ctaLabel: 'Explore Agricultural Solar',
    to: '/services',
    image: GENERATED_ASSETS.agriculturalSolar,
    imageAlt: 'Ground-mounted solar panels powering agricultural irrigation beside green crops',
  },
  {
    id: 'government',
    title: 'Solar for Government Projects',
    description:
      'Solar infrastructure solutions for government departments and public institutions.',
    ctaLabel: 'Discuss Government Projects',
    to: '/industries/government-psus',
    image: GENERATED_ASSETS.heroSolarRooftop,
    imageAlt: 'Institutional building rooftop solar installation engineered for public sector facilities',
  },
];

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
  iconName: 'Sliders' | 'Wrench' | 'ShieldCheck' | 'Cpu' | 'Headphones' | 'HeartHandshake';
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Customized Solar Solutions',
    description:
      'Every rooftop and load profile is evaluated individually so system sizing aligns with actual site geometry and power demand.',
    iconName: 'Sliders',
  },
  {
    number: '02',
    title: 'Professional Installation',
    description:
      'Structured mounting, tidy DC/AC cabling, earthing, and safety compliance handled by trained installation personnel.',
    iconName: 'Wrench',
  },
  {
    number: '03',
    title: 'Quality-Focused Approach',
    description:
      'Emphasis on proven tier-one solar modules, compliant inverters, and weather-resilient structural components.',
    iconName: 'ShieldCheck',
  },
  {
    number: '04',
    title: 'Technical Assistance',
    description:
      'Guidance across site feasibility, net-metering documentation, system architecture selection, and utility coordination.',
    iconName: 'Cpu',
  },
  {
    number: '05',
    title: 'Maintenance and Support',
    description:
      'Ongoing preventive inspection, performance checks, and responsive repair assistance to keep arrays operating reliably.',
    iconName: 'Headphones',
  },
  {
    number: '06',
    title: 'Customer-Centric Service',
    description:
      'Transparent proposals, clear timelines, and direct communication from initial site visit in Lucknow through commissioning.',
    iconName: 'HeartHandshake',
  },
];

export interface SolarSolutionItem {
  slug: 'on-grid' | 'off-grid' | 'hybrid';
  title: string;
  shortName: string;
  intro: string;
  description: string;
  benefits: string[];
  idealApplication: string;
  image: string;
  imageAlt: string;
  architectureSummary: string;
}

export const SOLAR_SOLUTIONS: SolarSolutionItem[] = [
  {
    slug: 'on-grid',
    shortName: 'On-Grid Solar',
    title: 'On-Grid Solar',
    intro:
      'Grid-tied solar photovoltaic systems that synchronize directly with your local electricity utility through net metering.',
    description:
      'On-Grid systems generate clean daytime electricity for immediate consumption and export surplus units back to the utility grid, helping lower monthly electricity bills where grid supply is steady.',
    benefits: [
      'Lower capital cost since battery banks are not required',
      'Eligible framework for residential net-metering connections',
      'Minimal ongoing maintenance with high operational efficiency',
      'Scalable capacity from residential rooftops to industrial plants',
    ],
    idealApplication: 'Urban homes, offices, schools, and commercial buildings with reliable grid availability.',
    image: GENERATED_ASSETS.residentialSolar,
    imageAlt: 'On-grid residential rooftop solar array under clear daytime sky',
    architectureSummary: 'Solar Modules -> Grid-Tied Inverter -> Bidirectional Net Meter -> Utility Grid',
  },
  {
    slug: 'off-grid',
    shortName: 'Off-Grid Solar',
    title: 'Off-Grid Solar',
    intro:
      'Autonomous solar power generation paired with dedicated battery storage for complete independence from utility lines.',
    description:
      'Off-Grid solar systems store harvested solar energy in battery banks to supply power day and night without relying on external grid infrastructure.',
    benefits: [
      'Uninterrupted electricity in areas with frequent outages or zero grid access',
      'Independent daytime generation and nighttime battery discharge',
      'Customizable battery autonomy based on critical load duration',
      'Clean alternative to noisy diesel generators',
    ],
    idealApplication: 'Rural properties, farmhouses, agricultural installations, and remote sites.',
    image: GENERATED_ASSETS.agriculturalSolar,
    imageAlt: 'Off-grid solar panel array powering rural agricultural operations',
    architectureSummary: 'Solar Modules -> Charge Controller -> Battery Bank -> Off-Grid Inverter -> Loads',
  },
  {
    slug: 'hybrid',
    shortName: 'Hybrid Solar System',
    title: 'Hybrid Solar System',
    intro:
      'Intelligent combined architecture uniting utility grid connectivity with lithium or tubular battery energy storage.',
    description:
      'Hybrid solar systems automatically prioritize solar generation, store reserve power for outage protection, and interact with the grid for balanced energy security.',
    benefits: [
      'Automatic backup power during grid disruptions and load shedding',
      'Supports net-metering export alongside stored reserve capacity',
      'Smart energy management across solar, battery, and grid sources',
      'Future-ready platform for expanding storage requirements',
    ],
    idealApplication: 'Hospitals, clinics, modern villas, IT offices, and critical facilities.',
    image: GENERATED_ASSETS.solutionSolarSystem,
    imageAlt: 'Hybrid solar inverter and modular battery storage wall system',
    architectureSummary: 'Solar Modules -> Hybrid Inverter <-> Battery Storage + Bidirectional Grid',
  },
];

export interface IndustryItem {
  slug: string;
  name: string;
  summary: string;
  challenges: string;
  solarApproach: string;
  image: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: 'manufacturing',
    name: 'Manufacturing',
    summary: 'High-capacity rooftop and ground-mounted arrays engineered to offset daytime industrial production loads.',
    challenges: 'Continuous daytime machinery demand and high commercial power tariffs elevate operational expenses.',
    solarApproach: 'Parallel daytime PV generation synchronized with factory distribution boards and LT/HT panels.',
    image: GENERATED_ASSETS.industrialSolar,
  },
  {
    slug: 'housing',
    name: 'Housing',
    summary: 'Clean rooftop installations tailored for independent homes, villas, and residential housing societies.',
    challenges: 'Rising household cooling, appliance, and EV charging loads drive monthly utility costs upward.',
    solarApproach: 'Compact aesthetic rooftop structures with net-metering and PM Surya Ghar Yojana guidance where applicable.',
    image: GENERATED_ASSETS.residentialSolar,
  },
  {
    slug: 'hospitals',
    name: 'Hospitals',
    summary: 'Dependable solar and hybrid backup solutions supporting critical healthcare environments around the clock.',
    challenges: 'Healthcare facilities require uninterrupted, clean power stability for diagnostics, lighting, and HVAC.',
    solarApproach: 'Hybrid solar-plus-storage configurations designed for seamless continuity and daytime load reduction.',
    image: GENERATED_ASSETS.solutionSolarSystem,
  },
  {
    slug: 'educational-institutions',
    name: 'Educational Institutions',
    summary: 'Campus solar installations for schools, colleges, and universities whose peak electricity demand aligns with daylight hours.',
    challenges: 'Large daytime occupancy across classrooms and labs matches peak solar irradiation hours.',
    solarApproach: 'High-yield rooftop arrays across academic blocks that turn unused roof area into clean campus energy.',
    image: GENERATED_ASSETS.commercialSolar,
  },
  {
    slug: 'hotels',
    name: 'Hotels',
    summary: 'Commercial rooftop solar infrastructure for hotels, resorts, banquet halls, and hospitality venues.',
    challenges: 'Round-the-clock HVAC, water heating, kitchen equipment, and guest comfort create heavy base energy loads.',
    solarApproach: 'Engineered commercial PV systems designed to trim daytime utility draw without altering guest aesthetics.',
    image: GENERATED_ASSETS.heroSolarRooftop,
  },
  {
    slug: 'commercial-buildings',
    name: 'Commercial Buildings',
    summary: 'Corporate office parks, showrooms, and retail complexes lowering daytime operational electricity costs.',
    challenges: 'Commercial tariff slabs and daytime air-conditioning demand reduce building operating margins.',
    solarApproach: 'Elevated or flush-mounted commercial rooftop arrays optimizing available terrace square footage.',
    image: GENERATED_ASSETS.commercialSolar,
  },
  {
    slug: 'government-psus',
    name: 'Government & PSUs',
    summary: 'Compliant solar infrastructure planning and execution for government departments, offices, and public sector units.',
    challenges: 'Public infrastructure mandates require strict technical documentation, durability, and standards adherence.',
    solarApproach: 'Standardized engineering, clear tender-aligned specifications, and dependable post-commissioning maintenance.',
    image: GENERATED_ASSETS.heroSolarRooftop,
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  image: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'installations',
    number: '01',
    title: 'Solar System Installations',
    summary:
      'End-to-end rooftop and ground-mounted solar photovoltaic installation for homes, businesses, industries, farms, and institutions across Lucknow and Uttar Pradesh.',
    deliverables: [
      'Physical rooftop structural assessment and shading evaluation',
      'Galvanized or anodized mounting structures engineered for wind loads',
      'Clean DC/AC wiring, surge protection, lightning arrestors, and earthing',
      'Commissioning, safety testing, and net-meter coordination',
    ],
    image: GENERATED_ASSETS.heroSolarRooftop,
  },
  {
    id: 'custom-solutions',
    number: '02',
    title: 'Custom Solar Solutions',
    summary:
      'Tailored system architecture engineered around your exact electricity bill history, sanctioned load, roof orientation, and backup priorities.',
    deliverables: [
      'Load profile analysis and kW capacity sizing',
      'On-Grid, Off-Grid, or Hybrid topology recommendation',
      'Shadow-free 3D layout planning and array orientation optimization',
      'Future expansion readiness for EV charging or battery storage',
    ],
    image: GENERATED_ASSETS.solutionSolarSystem,
  },
  {
    id: 'maintenance-repair',
    number: '03',
    title: 'Solar Maintenance and Repair',
    summary:
      'Structured preventive maintenance, module inspection, inverter diagnostics, and corrective repair services to protect long-term energy generation.',
    deliverables: [
      'Scheduled panel cleaning and mounting fastener inspection',
      'Inverter health diagnostics, string voltage, and thermal checks',
      'Earthing continuity and surge protection verification',
      'Prompt troubleshooting and component replacement assistance',
    ],
    image: GENERATED_ASSETS.commercialSolar,
  },
  {
    id: 'government-financing',
    number: '04',
    title: 'Government Financing Assistance',
    summary:
      'Clear step-by-step assistance for navigating eligible government rooftop solar schemes, documentation requirements, and solar financing pathways.',
    deliverables: [
      'Information support for PM Surya Ghar Yojana portal registration',
      'Checklist guidance for identity, electricity bill, and bank records',
      'Assistance connecting with participating solar loan desks where required',
      'Transparent updates without unverified subsidy promises',
    ],
    image: GENERATED_ASSETS.residentialSolar,
  },
];

export const INSTALLATION_PROCESS = [
  {
    step: '01',
    title: 'Submit Your Enquiry',
    description:
      'Share your property type, location in Lucknow or nearby regions, and recent electricity consumption via phone, WhatsApp, or our website form.',
  },
  {
    step: '02',
    title: 'Book Your Site Visit',
    description:
      'Our technical team visits your property to measure usable roof area, inspect shading patterns, and verify your existing electrical panel.',
  },
  {
    step: '03',
    title: 'Get a Customized Proposal',
    description:
      'Receive a transparent engineering proposal detailing recommended kW capacity, system type, component specifications, and clear timelines.',
  },
  {
    step: '04',
    title: 'Installation & Commissioning',
    description:
      'Trained technicians complete structural mounting, module wiring, inverter setup, safety earthing, and utility inspection coordination.',
  },
  {
    step: '05',
    title: 'After-Sales Support',
    description:
      'Continued monitoring guidance, preventive maintenance schedules, and responsive technical assistance long after handover.',
  },
];

export interface PortfolioTemplate {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Industrial' | 'Agricultural' | 'Institutional' | 'Government';
  location: string;
  systemType: string;
  statusNote: string;
  image: string;
}

export const PORTFOLIO_TEMPLATES: PortfolioTemplate[] = [
  {
    id: 'proj-res-template',
    title: 'Residential Rooftop Solar Showcase (Template)',
    category: 'Residential',
    location: 'Lucknow, Uttar Pradesh',
    systemType: 'On-Grid / Hybrid Residential PV',
    statusNote: 'Placeholder template - awaiting verified site photographs and commissioned capacity details.',
    image: GENERATED_ASSETS.residentialSolar,
  },
  {
    id: 'proj-com-template',
    title: 'Commercial Office Rooftop Showcase (Template)',
    category: 'Commercial',
    location: 'Lucknow, Uttar Pradesh',
    systemType: 'Commercial On-Grid PV',
    statusNote: 'Placeholder template - verified commercial installation records will be published here.',
    image: GENERATED_ASSETS.commercialSolar,
  },
  {
    id: 'proj-ind-template',
    title: 'Industrial Manufacturing Facility (Template)',
    category: 'Industrial',
    location: 'Uttar Pradesh',
    systemType: 'High-Capacity Industrial Solar',
    statusNote: 'Placeholder template - awaiting verified industrial project specifications.',
    image: GENERATED_ASSETS.industrialSolar,
  },
  {
    id: 'proj-agr-template',
    title: 'Agricultural Solar Deployment (Template)',
    category: 'Agricultural',
    location: 'Uttar Pradesh',
    systemType: 'Off-Grid / Solar Pumping Architecture',
    statusNote: 'Placeholder template - verified agricultural site case study pending upload.',
    image: GENERATED_ASSETS.agriculturalSolar,
  },
  {
    id: 'proj-inst-template',
    title: 'Educational & Healthcare Campus (Template)',
    category: 'Institutional',
    location: 'Lucknow, Uttar Pradesh',
    systemType: 'Institutional Rooftop Solar',
    statusNote: 'Placeholder template - verified institutional case study pending client release.',
    image: GENERATED_ASSETS.solutionSolarSystem,
  },
  {
    id: 'proj-gov-template',
    title: 'Public Infrastructure Solar Project (Template)',
    category: 'Government',
    location: 'Uttar Pradesh',
    systemType: 'Government & PSU Solar Infrastructure',
    statusNote: 'Placeholder template - verified public project documentation pending clearance.',
    image: GENERATED_ASSETS.heroSolarRooftop,
  },
];

export interface TestimonialTemplate {
  id: string;
  clientName: string;
  image: string;
  slotTitle?: string;
  segment: string;
  quotePlaceholder: string;
  attributionPlaceholder: string;
}

export const TESTIMONIAL_TEMPLATES: TestimonialTemplate[] = [
  {
    id: 'test-anita-devi',
    clientName: 'Anita Devi',
    image: 'https://plain-apac-prod-public.komododecks.com/202611/20/LM4fSkznmgWZjldSEE2Z/image.png',
    slotTitle: 'Smooth Home Installation & Clear Guidance',
    segment: 'Residential Rooftop · Lucknow',
    quotePlaceholder:
      'Satya Solar Solution explained every step clearly during our home site visit and completed the rooftop mounting and wiring neatly on schedule.',
    attributionPlaceholder: 'Anita Devi · Homeowner, Gomti Nagar, Lucknow',
  },
  {
    id: 'test-rajesh-sharma',
    clientName: 'Rajesh Sharma',
    image: 'https://plain-apac-prod-public.komododecks.com/202611/20/hu0AsyJjWpmFAK2yGW1P/image.png',
    slotTitle: 'Dependable Commercial Solar Execution',
    segment: 'Commercial Building · Lucknow',
    quotePlaceholder:
      'Their engineering team sized our rooftop solar setup based on our daytime electricity load and coordinated the documentation smoothly from start to finish.',
    attributionPlaceholder: 'Rajesh Sharma · Business Owner, Vibhuti Khand, Lucknow',
  },
  {
    id: 'test-ankit-singh',
    clientName: 'Ankit Singh',
    image: 'https://plain-apac-prod-public.komododecks.com/202611/20/O86bhH3wRf1lxufHesnj/image.png',
    slotTitle: 'Reliable Hybrid Power & Clean Cabling',
    segment: 'Hybrid Solar · Lucknow',
    quotePlaceholder:
      'We wanted dependable power backup alongside grid connectivity. The installation team maintained high safety standards and walked us through system monitoring.',
    attributionPlaceholder: 'Ankit Singh · Residential Client, Indira Nagar, Lucknow',
  },
  {
    id: 'test-mahesh-agarwal',
    clientName: 'Mahesh Agarwal',
    image: 'https://plain-apac-prod-public.komododecks.com/202611/20/TGZfFW7JOaFGQoJxkdzE/image.png',
    slotTitle: 'Transparent Proposal & Technical Support',
    segment: 'Commercial & Industrial · Uttar Pradesh',
    quotePlaceholder:
      'From structure quality to inverter setup, everything matched the technical proposal. Their local support team remains responsive whenever we have questions.',
    attributionPlaceholder: 'Mahesh Agarwal · Facility Partner, Lucknow Region',
  },
  {
    id: 'test-sunita-mishra',
    clientName: 'Sunita Mishra',
    image: 'https://plain-apac-prod-public.komododecks.com/202611/20/RY6HYnFJMehPJqRXyvDQ/image.png',
    slotTitle: 'Helpful PM Surya Ghar Registration Support',
    segment: 'PM Surya Ghar Consultation · Lucknow',
    quotePlaceholder:
      'The team guided our family patiently through the rooftop assessment, net-metering steps, and portal checklist without any confusion.',
    attributionPlaceholder: 'Sunita Mishra · Homeowner, Aliganj, Lucknow',
  },
];

export interface BlogArticle {
  slug: string;
  title: string;
  titleNote?: string;
  category: string;
  status: string;
  readTime: string;
  excerpt: string;
  image: string;
  sections: { heading: string; body: string }[];
  disclaimer?: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'hotels-and-marriage-halls-india',
    title: 'By Hotels and Marriage Halls in India',
    titleNote: 'Working Title - Pending Final Editorial Clarification',
    category: 'Hospitality & Commercial',
    status: 'Editorial Draft Placeholder',
    readTime: '4 min read',
    excerpt:
      'Draft framework exploring how hotels, resorts, and marriage halls in India evaluate rooftop solar to balance continuous hospitality electricity loads.',
    image: GENERATED_ASSETS.heroSolarRooftop,
    sections: [
      {
        heading: 'Editorial Note',
        body: 'This article title is currently marked as pending clarification prior to final publication. The structure below outlines the planned informational guide for hospitality owners in Lucknow and across India.',
      },
      {
        heading: 'Understanding Hospitality Power Profiles',
        body: 'Hotels and banquet venues experience concentrated electricity demand across air-conditioning, lighting, kitchen operations, and guest rooms. Evaluating hourly load curves helps determine whether On-Grid or Hybrid solar architecture fits best.',
      },
      {
        heading: 'Site Assessment & Structural Readiness',
        body: 'Before installing solar arrays on commercial hospitality roofs, engineers review usable terrace area, parapet shading, roof waterproofing integrity, and existing transformer or DG synchronization requirements.',
      },
    ],
  },
  {
    slug: 'switching-to-solar-panels-for-restaurants',
    title: 'Switching to Solar Panels for Restaurants',
    category: 'Commercial Solar',
    status: 'Draft Guide',
    readTime: '5 min read',
    excerpt:
      'Key considerations for restaurant and cafe owners assessing rooftop solar capacity, daytime cooling loads, and commercial net-metering feasibility.',
    image: GENERATED_ASSETS.commercialSolar,
    sections: [
      {
        heading: 'Why Restaurants Look at Rooftop Solar',
        body: 'Restaurants operate refrigeration, HVAC, ventilation, and kitchen appliances through peak daytime hours - aligning closely with solar generation windows.',
      },
      {
        heading: 'Evaluating Roof Space & Sanctioned Load',
        body: 'Many dining establishments operate within multi-tenant plazas or independent buildings. A physical site survey confirms roof rights, shadow clearance from exhaust ducts, and utility connection capacity.',
      },
      {
        heading: 'Next Steps in Lucknow',
        body: 'Schedule a complimentary site inspection with Satya Solar Solution to review your recent commercial electricity bills and receive a customized technical assessment.',
      },
    ],
  },
  {
    slug: 'how-to-compare-solar-quotes-in-india',
    title: 'How to Compare Solar Quotes in India',
    category: 'Buyer Guide',
    status: 'Draft Guide',
    readTime: '6 min read',
    excerpt:
      'A structured checklist for comparing solar proposals beyond headline price - covering module technology, inverter warranty, mounting steel, and after-sales service.',
    image: GENERATED_ASSETS.solutionSolarSystem,
    sections: [
      {
        heading: '1. Compare Total System Design, Not Just kW Price',
        body: 'Two quotes for the same kilowatt capacity can differ significantly in module efficiency, inverter topology, DC cable gauge, and mounting structure durability.',
      },
      {
        heading: '2. Inspect Balance of System & Safety Gear',
        body: 'Verify whether ACDB/DCDB protection boxes, surge protection devices (SPDs), lightning arrestors, and dedicated earthing pits are explicitly itemized in the proposal.',
      },
      {
        heading: '3. Clarify Warranty Terms & Maintenance Scope',
        body: 'Check manufacturer product vs. linear performance warranties alongside the installer’s workmanship coverage and local after-sales response commitment.',
      },
    ],
  },
  {
    slug: 'pm-surya-ghar-2-2-2027-lucknow-solar-rooftop-guide',
    title: 'PM Surya Ghar 2.2 in 2027: Solar Rooftop Price List in Lucknow With and Without Subsidy',
    category: 'Policy & Consumer Guide',
    status: 'Placeholder - Awaiting Verified Official 2027 Figures',
    readTime: '5 min read',
    excerpt:
      'Structured placeholder guide prepared for verified 2027 MNRE/UPNEDA pricing benchmarks and official PM Surya Ghar scheme updates in Lucknow.',
    image: GENERATED_ASSETS.residentialSolar,
    sections: [
      {
        heading: 'Verification Notice',
        body: 'Verified 2027 rooftop pricing schedules, official subsidy slabs, and any updates referenced as PM Surya Ghar 2.2 will only be published after formal notification by MNRE and relevant Uttar Pradesh state authorities.',
      },
      {
        heading: 'What Influences Rooftop Solar Pricing in Lucknow',
        body: 'System pricing depends on selected kW capacity, On-Grid vs. Hybrid configuration, elevated vs. standard roof structure height, module technology, and inverter brand specifications.',
      },
      {
        heading: 'Request a Current Site-Specific Estimate',
        body: 'For accurate, up-to-date guidance tailored to your Lucknow residence and active government portal norms, contact Satya Solar Solution directly for a free site consultation.',
      },
    ],
    disclaimer:
      'No unverified 2027 pricing or subsidy figures are published in this draft placeholder. Final costs and scheme benefits are subject to official government notifications and site evaluation.',
  },
];

export interface SolarPartnerShowcaseItem {
  id: string;
  category: string;
  title: string;
  focus: string;
  statusLabel: string;
}

export const SOLAR_PARTNER_SHOWCASE: SolarPartnerShowcaseItem[] = [
  {
    id: 'partner-modules',
    category: 'Solar PV Modules',
    title: 'Tier-1 Solar Panel Manufacturers',
    focus: 'High-efficiency Mono-PERC & TOPCon bifacial solar modules sourced for residential and commercial rooftops.',
    statusLabel: 'Authorized OEM Slot',
  },
  {
    id: 'partner-inverters',
    category: 'Solar Inverters',
    title: 'Grid-Tied & Hybrid Inverter Partners',
    focus: 'BIS-compliant string, micro, and hybrid inverters engineered for Indian grid conditions.',
    statusLabel: 'Technology Partner Slot',
  },
  {
    id: 'partner-storage',
    category: 'Energy Storage & BOS',
    title: 'Battery & Balance-of-System Partners',
    focus: 'Lithium/tubular storage banks, galvanized mounting structures, and ACDB/DCDB protection gear.',
    statusLabel: 'System Partner Slot',
  },
  {
    id: 'partner-finance',
    category: 'Financing & Channel',
    title: 'Solar Financing & Channel Associates',
    focus: 'Coordinated banking desks and regional channel associates supporting Lucknow & UP deployments.',
    statusLabel: 'Channel Network Slot',
  },
];

export const PM_SURYA_GHAR_FAQS = [
  {
    question: 'What is PM Surya Ghar 2.0 (2027) / Muft Bijli Yojana?',
    answer:
      'It is the Government of India’s flagship residential rooftop solar program and its upcoming 2027 roadmap designed to help eligible households install grid-connected rooftop solar systems through the official national portal.',
  },
  {
    question: 'Who is generally eligible to apply under the scheme?',
    answer:
      'Eligibility norms are governed by official MNRE and DISCOM guidelines - typically covering Indian residential homeowners with a valid domestic electricity connection and suitable unshaded roof space. Final eligibility is subject to official portal verification.',
  },
  {
    question: 'Does Satya Solar Solution guarantee subsidy approval or fixed 2027 subsidy amounts?',
    answer:
      'No. Subsidy amounts, slabs, and disbursement timelines - including any PM Surya Ghar 2.0 updates for 2027 - are determined solely by official government notifications, DISCOM feasibility, and portal verification. We assist with accurate documentation and process guidance.',
  },
  {
    question: 'How does Satya Solar Solution assist Lucknow homeowners?',
    answer:
      'We conduct your physical roof assessment, recommend an appropriately sized On-Grid or Hybrid system, guide you through national portal registration steps, and handle compliant installation, net-metering coordination, and commissioning.',
  },
];

export const GENERAL_FAQS = [
  {
    question: 'Which areas does Satya Solar Solution serve?',
    answer:
      'Our primary market is Lucknow, Uttar Pradesh, and surrounding regions, supporting residential, commercial, industrial, agricultural, and government solar requirements.',
  },
  {
    question: 'Does installing solar guarantee a ₹0 electricity bill?',
    answer:
      'No. Actual electricity bills and savings depend on electricity consumption, system capacity, tariffs, applicable net-metering regulations, weather, and fixed utility charges. Zero billing is not guaranteed.',
  },
  {
    question: 'What is the difference between On-Grid, Off-Grid, and Hybrid solar?',
    answer:
      'On-Grid systems connect directly to the utility grid without batteries and export surplus daytime power via net metering. Off-Grid systems run independently using battery storage. Hybrid systems combine utility grid connectivity with battery backup.',
  },
  {
    question: 'How much roof space is required for a rooftop solar system?',
    answer:
      'Typically, around 80 to 100 sq. ft. of shadow-free rooftop area is needed per kW of solar capacity, depending on module wattage and mounting structure layout.',
  },
  {
    question: 'What maintenance does a solar plant require after installation?',
    answer:
      'Solar systems require periodic module surface cleaning, inverter health checks, and electrical connection inspections. Satya Solar Solution offers dedicated preventive maintenance and support tracking.',
  },
  {
    question: 'How do I book a free solar site visit in Lucknow?',
    answer:
      'You can submit our online consultation form, call +91 9889285285, or message us on WhatsApp at +91 9889285285 to schedule a complimentary site assessment.',
  },
];
