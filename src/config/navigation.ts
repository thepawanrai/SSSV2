export interface NavSubItem {
  label: string;
  to: string;
  description?: string;
}

export interface NavItem {
  label: string;
  to: string;
  children?: NavSubItem[];
}

export const MAIN_NAVIGATION: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Service', to: '/services' },
  {
    label: 'Solutions',
    to: '/solar-solutions',
    children: [
      { label: 'On-Grid Solar', to: '/solar-solutions/on-grid' },
      { label: 'Off-Grid Solar', to: '/solar-solutions/off-grid' },
      { label: 'Hybrid Solar', to: '/solar-solutions/hybrid' },
      { label: 'PM Surya Ghar Yojana', to: '/pm-surya-ghar-yojana' },
      { label: 'Solar Installation Calculator', to: '/calculators/solar-installation' },
      { label: 'Solar Energy Calculator', to: '/calculators/solar-energy' },
    ],
  },
  {
    label: 'Industries',
    to: '/industries',
    children: [
      { label: 'Manufacturing', to: '/industries/manufacturing' },
      { label: 'Housing', to: '/industries/housing' },
      { label: 'Hospitals', to: '/industries/hospitals' },
      { label: 'Educational Institutions', to: '/industries/educational-institutions' },
      { label: 'Hotels', to: '/industries/hotels' },
      { label: 'Commercial Buildings', to: '/industries/commercial-buildings' },
      { label: 'Government & PSUs', to: '/industries/government-psus' },
      { label: 'All Industries', to: '/industries' },
    ],
  },
  { label: 'Partners', to: '/partners' },
  {
    label: 'About',
    to: '/about',
    children: [
      { label: 'About', to: '/about' },
      { label: 'Company Profile', to: '/about/company-profile' },
      { label: 'Leadership Team', to: '/about/leadership-team' },
      { label: 'Awards', to: '/about/awards' },
      { label: 'Digital Card', to: '/anand-yadav' },
    ],
  },
  { label: 'Contact', to: '/contact' },
];

export const FOOTER_LINKS = {
  quickLinks: [
    { label: 'Digital Card', to: '/anand-yadav' },
    { label: 'Testimonials', to: '/testimonials' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Blog', to: '/blog' },
    { label: 'Company Profile', to: '/about/company-profile' },
    { label: 'PM Surya Ghar Yojana', to: '/pm-surya-ghar-yojana' },
    { label: 'Portfolio', to: '/portfolio' },
    { label: 'Installation Calculator', to: '/calculators/solar-installation' },
    { label: 'Energy Calculator', to: '/calculators/solar-energy' },
  ],
  solutions: [
    { label: 'All Solar Solutions', to: '/solar-solutions' },
    { label: 'On-Grid Solar', to: '/solar-solutions/on-grid' },
    { label: 'Off-Grid Solar', to: '/solar-solutions/off-grid' },
    { label: 'Hybrid Solar', to: '/solar-solutions/hybrid' },
    { label: 'Installation Calculator', to: '/calculators/solar-installation' },
    { label: 'Energy Calculator', to: '/calculators/solar-energy' },
    { label: 'Maintenance & Support', to: '/maintenance-support' },
    { label: 'Warranty & Guarantee', to: '/warranty-guarantee' },
  ],
  industries: [
    { label: 'Manufacturing', to: '/industries/manufacturing' },
    { label: 'Housing & Residential', to: '/industries/housing' },
    { label: 'Hospitals & Healthcare', to: '/industries/hospitals' },
    { label: 'Educational Institutions', to: '/industries/educational-institutions' },
    { label: 'Hotels & Hospitality', to: '/industries/hotels' },
    { label: 'Commercial Buildings', to: '/industries/commercial-buildings' },
    { label: 'Government & PSUs', to: '/industries/government-psus' },
  ],
  companyAndSupport: [
    { label: 'Refer & Earn', to: '/refer-and-earn' },
    { label: 'Become a Channel Partner', to: '/become-a-channel-partner' },
    { label: 'Careers', to: '/careers' },
    { label: 'Help Center', to: '/help-center' },
    { label: 'FAQs', to: '/faqs' },
    { label: 'Legal', to: '/legal' },
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms & Conditions', to: '/terms-and-conditions' },
    { label: 'Cancellation Policy', to: '/cancellation-policy' },
  ],
};
