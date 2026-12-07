import {
  BlogCategory,
  BlogPost,
  CalculatorSetting,
  FAQ,
  HelpArticle,
  PageModel,
  WebsiteSetting,
} from '../models/index.ts';

const INITIAL_BLOG_CATEGORIES = [
  { name: 'Hospitality & Commercial', slug: 'hospitality-commercial', description: 'Solar guides for hotels, banquet halls, and dining establishments' },
  { name: 'Commercial Solar', slug: 'commercial-solar', description: 'Rooftop solar planning for commercial enterprises' },
  { name: 'Buyer Guide', slug: 'buyer-guide', description: 'Checklists and proposal comparison tips' },
  { name: 'Policy & Consumer Guide', slug: 'policy-consumer-guide', description: 'Government rooftop solar scheme updates' },
];

const INITIAL_BLOG_POSTS = [
  {
    title: 'By Hotels and Marriage Halls in India',
    titleNote: 'Working Title - Pending Final Editorial Clarification',
    slug: 'hotels-and-marriage-halls-india',
    category: 'Hospitality & Commercial',
    excerpt:
      'Draft framework exploring how hotels, resorts, and marriage halls in India evaluate rooftop solar to balance continuous hospitality electricity loads.',
    featuredImage: '/src/assets/images/hero_solar_rooftop_1796599350555.jpg',
    readTime: '4 min read',
    status: 'published',
    statusLabel: 'Editorial Draft Placeholder',
    isFeatured: true,
    seoTitle: 'Solar Planning for Hotels and Marriage Halls in India | Satya Solar Solution',
    seoDescription: 'Draft framework for hotels and marriage halls evaluating commercial rooftop solar in Lucknow and India.',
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
    title: 'Switching to Solar Panels for Restaurants',
    slug: 'switching-to-solar-panels-for-restaurants',
    category: 'Commercial Solar',
    excerpt:
      'Key considerations for restaurant and cafe owners assessing rooftop solar capacity, daytime cooling loads, and commercial net-metering feasibility.',
    featuredImage: '/src/assets/images/segment_commercial_solar_1796599351008.jpg',
    readTime: '5 min read',
    status: 'published',
    statusLabel: 'Draft Guide',
    isFeatured: true,
    seoTitle: 'Switching to Solar Panels for Restaurants | Satya Solar Solution Lucknow',
    seoDescription: 'Guide for restaurants evaluating commercial rooftop solar panels, HVAC offset, and site surveys in Lucknow.',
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
    title: 'How to Compare Solar Quotes in India',
    slug: 'how-to-compare-solar-quotes-in-india',
    category: 'Buyer Guide',
    excerpt:
      'A structured checklist for comparing solar proposals beyond headline price - covering module technology, inverter warranty, mounting steel, and after-sales service.',
    featuredImage: '/src/assets/images/solution_solar_system_1796599352567.jpg',
    readTime: '6 min read',
    status: 'published',
    statusLabel: 'Draft Guide',
    isFeatured: false,
    seoTitle: 'How to Compare Solar Quotes in India | Satya Solar Solution',
    seoDescription: 'Checklist for evaluating solar panel proposals in India including BOS safety gear, mounting, and warranties.',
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
    title: 'PM Surya Ghar 2.2 in 2027: Solar Rooftop Price List in Lucknow With and Without Subsidy',
    slug: 'pm-surya-ghar-2-2-2027-lucknow-solar-rooftop-guide',
    category: 'Policy & Consumer Guide',
    excerpt:
      'Structured placeholder guide prepared for verified 2027 MNRE/UPNEDA pricing benchmarks and official PM Surya Ghar scheme updates in Lucknow.',
    featuredImage: '/src/assets/images/segment_residential_solar_1796599350999.jpg',
    readTime: '5 min read',
    status: 'published',
    statusLabel: 'Placeholder - Awaiting Verified Official 2027 Figures',
    isFeatured: false,
    seoTitle: 'PM Surya Ghar 2.2 in 2027 Lucknow Solar Guide | Satya Solar Solution',
    seoDescription: 'Editorial placeholder prepared for verified 2027 Lucknow solar rooftop pricing and PM Surya Ghar official updates.',
    disclaimer:
      'No unverified 2027 pricing or subsidy figures are published in this draft placeholder. Final costs and scheme benefits are subject to official government notifications and site evaluation.',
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
  },
];

const INITIAL_FAQS = [
  {
    question: 'Which areas does Satya Solar Solution serve?',
    answer:
      'Our primary market is Lucknow, Uttar Pradesh, and surrounding regions, supporting residential, commercial, industrial, agricultural, and government solar requirements.',
    category: 'General',
    displayOrder: 1,
    isPublished: true,
  },
  {
    question: 'Does installing solar guarantee a ₹0 electricity bill?',
    answer:
      'No. Actual electricity bills and savings depend on electricity consumption, system capacity, tariffs, applicable net-metering regulations, weather, and fixed utility charges. Zero billing is not guaranteed.',
    category: 'Savings & Billing',
    displayOrder: 2,
    isPublished: true,
  },
  {
    question: 'What is the difference between On-Grid, Off-Grid, and Hybrid solar?',
    answer:
      'On-Grid systems connect directly to the utility grid without batteries. Off-Grid systems run independently using battery storage. Hybrid systems combine utility grid connectivity with battery backup.',
    category: 'Solar Solutions',
    displayOrder: 3,
    isPublished: true,
  },
  {
    question: 'How do I book a free solar site visit in Lucknow?',
    answer:
      'You can submit our online consultation form, call +91 9889285285, or message us on WhatsApp at +91 9889285285 to schedule a site assessment.',
    category: 'Installation',
    displayOrder: 4,
    isPublished: true,
  },
  {
    question: 'Does Satya Solar Solution guarantee PM Surya Ghar subsidy approval or fixed subsidy amounts?',
    answer:
      'No. Subsidy amounts, caps, and disbursement timelines are determined solely by official government policy, DISCOM feasibility, and portal verification. We assist you with documentation and installation.',
    category: 'PM Surya Ghar',
    displayOrder: 5,
    isPublished: true,
  },
];

const INITIAL_PAGES = [
  {
    slug: 'home',
    pageType: 'homepage',
    title: 'Powering a Greener Tomorrow.',
    kicker: 'Residential | Commercial | Industrial | Agricultural Solar Solutions',
    subtitle:
      'Cut your dependence on the grid and save money on monthly electricity bills with customized solar solutions from Satya Solar Solution.',
    ctaLabel: 'Get a Free Solar Site Visit in Lucknow',
    heroImage: '/src/assets/images/hero_solar_rooftop_1796599350555.jpg',
    seoTitle: 'Satya Solar Solution - Powering a Greener Tomorrow | Solar Company in Lucknow',
    seoDescription:
      'Customized residential, commercial, industrial, agricultural, and government solar panel installation in Lucknow, Uttar Pradesh by Satya Solar Solution.',
    isPublished: true,
  },
  {
    slug: 'warranty-guarantee',
    pageType: 'warranty',
    title: 'Warranty & Guarantee',
    kicker: 'Quality Assurance',
    subtitle: 'Clear separation between OEM component warranties and installation workmanship support.',
    lastUpdatedDate: '2026-12-01',
    sections: [
      {
        heading: 'Solar Panel Warranty',
        body: 'Solar PV module product and linear performance warranties are provided by the respective module manufacturer and documented per model in your signed proposal.',
      },
      {
        heading: 'Inverter Warranty',
        body: 'On-Grid, Off-Grid, and Hybrid inverter warranties follow official OEM terms stated in the approved equipment schedule.',
      },
      {
        heading: 'Product Warranty & Installation Workmanship',
        body: 'Mounting structure, cabling, ACDB/DCDB protection, and installation workmanship coverage terms are specified transparently in your formal EPC agreement.',
      },
      {
        heading: 'Maintenance Terms, Claim Procedure & Exclusions',
        body: 'Claims require valid serial numbers, commissioning records, and adherence to periodic cleaning/inspection guidelines. Physical impact, unauthorized tampering, and force majeure events are excluded per OEM terms.',
      },
    ],
    isPublished: true,
  },
  {
    slug: 'privacy-policy',
    pageType: 'legal',
    title: 'Privacy Policy',
    kicker: 'Policy Document',
    subtitle: 'How Satya Solar Solution collects, uses, and protects enquiry data submitted through this platform.',
    effectiveDate: '2026-12-01',
    lastUpdatedDate: '2026-12-01',
    sections: [
      {
        heading: '1. Information Collected',
        body: 'We collect contact details, site location, electricity bill estimates, uploaded support photos, or resumes voluntarily submitted through website forms.',
      },
      {
        heading: '2. Purpose of Processing',
        body: 'Submitted records are used strictly for site visit coordination, engineering quotations, maintenance ticket handling, recruitment, or partner evaluation.',
      },
      {
        heading: '3. Review Notice',
        body: 'This policy template is editable by administrators and should undergo formal legal review prior to commercial publication.',
      },
    ],
    isPublished: true,
  },
  {
    slug: 'terms-and-conditions',
    pageType: 'legal',
    title: 'Terms and Conditions',
    kicker: 'Policy Document',
    subtitle: 'Terms governing informational use of the Satya Solar Solution website and calculators.',
    effectiveDate: '2026-12-01',
    lastUpdatedDate: '2026-12-01',
    sections: [
      {
        heading: '1. Informational Estimates',
        body: 'Solar calculator outputs and informational articles are indicative only. Actual generation, pricing, and savings depend on site inspection and written contracts.',
      },
      {
        heading: '2. Government Subsidies & Approvals',
        body: 'Any references to PM Surya Ghar Yojana or net metering remain subject to official MNRE, UPNEDA, and local DISCOM rules.',
      },
    ],
    isPublished: true,
  },
  {
    slug: 'cancellation-policy',
    pageType: 'legal',
    title: 'Cancellation Policy',
    kicker: 'Policy Document',
    subtitle: 'Guidelines for rescheduling or cancelling site surveys and project orders.',
    effectiveDate: '2026-12-01',
    lastUpdatedDate: '2026-12-01',
    sections: [
      {
        heading: '1. Free Site Visit Appointments',
        body: 'Site visits in Lucknow may be rescheduled or cancelled prior to engineer dispatch by calling +91 9889285285.',
      },
      {
        heading: '2. EPC Orders',
        body: 'Order cancellations after equipment procurement or structural fabrication are governed by the terms in the signed customer contract.',
      },
    ],
    isPublished: true,
  },
];

const INITIAL_HELP_ARTICLES = [
  {
    title: 'How to Prepare for Your Free Solar Site Visit in Lucknow',
    slug: 'prepare-solar-site-visit-lucknow',
    category: 'Site Assessment',
    summary: 'Checklist of electricity bills, roof access, and shade considerations before our engineer visits.',
    content:
      'Keep your latest 3–6 months of electricity bills handy, ensure safe access to the terrace or roof, and note any future roof construction or water-tank relocation plans.',
    isPublished: true,
  },
  {
    title: 'Understanding Net Metering for On-Grid Rooftop Solar',
    slug: 'understanding-net-metering-on-grid',
    category: 'Billing & Metering',
    summary: 'How bidirectional meters measure imported and exported daytime solar units.',
    content:
      'A bidirectional net meter tracks electricity consumed from the grid alongside surplus solar power exported during sunny hours, enabling utility billing adjustments per state DISCOM norms.',
    isPublished: true,
  },
];

export async function seedInitialContent() {
  try {
    const existingSettings = await WebsiteSetting.findOne({ key: 'global' });
    if (!existingSettings) {
      await WebsiteSetting.create({ key: 'global' });
    }

    const existingCalc = await CalculatorSetting.findOne({ key: 'default' });
    if (!existingCalc) {
      await CalculatorSetting.create({ key: 'default' });
    }

    if ((await BlogCategory.countDocuments()) === 0) {
      await BlogCategory.insertMany(INITIAL_BLOG_CATEGORIES);
    }

    if ((await BlogPost.countDocuments()) === 0) {
      await BlogPost.insertMany(INITIAL_BLOG_POSTS);
    }

    if ((await FAQ.countDocuments()) === 0) {
      await FAQ.insertMany(INITIAL_FAQS);
    }

    if ((await PageModel.countDocuments()) === 0) {
      await PageModel.insertMany(INITIAL_PAGES);
    }

    if ((await HelpArticle.countDocuments()) === 0) {
      await HelpArticle.insertMany(INITIAL_HELP_ARTICLES);
    }
  } catch (err) {
    console.error('[Seed] Initial content check warning:', err instanceof Error ? err.message : err);
  }
}
