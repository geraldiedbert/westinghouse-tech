// Every claim on the site lives here, so the mockup can be made real by editing this file.
// Figures currently mirror heronpower.com's published specs, per the project owner's choice.

export const brand = {
  name: 'Westhouse Energy',
  short: 'Westhouse',
  product: 'Westhouse Core',
  productA: 'WESTHOUSE',
  productB: 'Core',
  careProgram: 'CoreCare',
  year: 2026,
};

export const nav = {
  solutions: [
    { label: 'Solar', href: '/solution/solar' },
    { label: 'Storage', href: '/solution/storage' },
    { label: 'Data Centers', href: '/solution/data-centers' },
  ],
  company: [
    { label: 'About', href: '/company/about' },
    { label: 'Careers', href: '/company/careers' },
    { label: 'News', href: '/news' },
  ],
  insights: { label: 'Insights', href: '/insights' },
  contact: { label: 'Contact', href: '/contact' },
};

export const footer = [
  { heading: 'Solutions', links: nav.solutions },
  {
    heading: 'Company',
    links: [
      { label: 'News', href: '/news' },
      { label: 'About', href: '/company/about' },
      { label: 'Careers', href: '/company/careers' },
      { label: 'Insights', href: '/insights' },
    ],
  },
  { heading: 'Social', links: [{ label: 'LinkedIn', href: '#' }, { label: 'X', href: '#' }] },
  {
    heading: 'Contact',
    links: [
      { label: 'General', href: '/contact' },
      { label: 'Commercial', href: '/contact' },
    ],
  },
];

export const home = {
  headline: 'Power for the grid to come',
  statement:
    'Westhouse Energy builds power electronics for a cleaner, more dependable, and lower-cost electric grid.',
  productIntro:
    'A unified medium-voltage power conversion platform for the gigawatt-scale demands of today.',
  madeIn: 'Made in the USA',
  features: [
    '98.6% DC-to-MV efficiency in a single conversion stage',
    'Software-defined controls for a more flexible grid',
    '99.5% availability from a fail-operational design',
  ],
  markets: [
    { label: 'Solar', href: '/solution/solar', img: '/images/solar.jpg', alt: 'Rows of solar panels on dry ground under a clear sky' },
    { label: 'Storage', href: '/solution/storage', img: '/images/storage-card.jpg', alt: 'High-voltage substation equipment against a blue sky' },
    { label: 'Data Centers', href: '/solution/data-centers', img: '/images/datacenters.jpg', alt: 'Aerial view of a large data center building beside a road' },
  ],
};

// Demo news: fictional items for the concept site. No real companies are named.
export const news = [
  {
    date: '12 November 2026',
    type: 'Press Release',
    title: 'Utility Partner Reserves 1.5 GW of Westhouse Core Manufacturing Capacity for Solar',
    href: '/news',
  },
  {
    date: '21 October 2026',
    type: 'Press Release',
    title: 'Westhouse Energy Signs Gigawatt-Scale 800 VDC Supply Agreement to Speed AI Data Center Buildouts',
    href: '/news',
  },
  {
    date: '21 September 2026',
    type: 'Press Release',
    title: 'Westhouse Energy and a European Utility Launch Pilot, Set Path to Multi-Year Capacity Reservation',
    href: '/news',
  },
  {
    date: '10 September 2026',
    type: 'Press Release',
    title: 'Westhouse Energy Closes $60 Million Credit Facility and Welcomes a Former Automotive CFO to Its Board',
    href: '/news',
  },
];

export const storage = {
  title: 'For Grid-Scale Storage',
  sub: 'A unified power conversion platform for the next wave of energy storage projects.',
  challenge:
    'Storage projects today rely on LV inverters and MVTs that are hard to procure, place, and service. Developers need a cleaner path to MV AC, one that pulls transformers off the critical path.',
  about: [
    'Westhouse Core is a modular, medium-voltage power conversion system designed from the ground up for utility-scale storage. It takes the place of the low-voltage inverters and step-up transformers found in most BESS sites today.',
    'Engineered for the grid’s changing requirements, it brings higher performance, a lower lifetime cost of ownership, and grid-forming controls, all backed by a domestic manufacturing base.',
    'Westhouse Core gives developers and integrators an open, configurable DC-block BESS PCS that delivers a 6% NPV uplift at the project level.',
  ],
  specs: [
    ['Power', '5.5 MVA'],
    ['DC Interface', '700 – 1,500 V'],
    ['AC Interface', '34.5 kV'],
    ['RTE Gain', '+2.4 pp'],
    ['Footprint Density', '+30%'],
  ],
  benefits: [
    { icon: 'gauge', title: 'Industry-leading performance', body: 'Single-stage conversion at 98.6% DC-to-MV efficiency recovers energy that multi-stage chains lose as heat.' },
    { icon: 'case', title: 'Built for reliability and easy repair', body: 'Modular power cells swap out in the field, so a single fault never takes the whole block offline.' },
    { icon: 'check', title: '99.5% availability backed by CoreCare', body: 'Our service program commits to 99.5% availability, with remote monitoring and spares held in region.' },
    { icon: 'flag', title: 'Domestic production and a de-risked supply chain', body: 'Assembled in the USA from a qualified supplier base, shortening lead times and easing domestic-content rules.' },
    { icon: 'battery', title: 'Works with any DC BESS solution', body: 'An open DC interface from 700 to 1,500 V connects to the battery containers developers already specify.' },
    { icon: 'tower', title: 'Native, open-source grid-forming controls', body: 'Grid-forming behavior ships in the controller, with open interfaces that integrators can inspect and tune.' },
  ],
  integrateTitle: 'Pair Westhouse Core with any DC BESS container to build a high-performance AC power block',
  compare: [
    { title: 'Westhouse Core + DC BESS', body: 'Tighter footprint and clearances deliver 30% more MW per acre.', variant: 'core' },
    { title: 'Traditional PCS Skid + DC BESS', body: 'MVT and PCS clearances push layouts larger and EPC costs higher.', variant: 'skid' },
  ],
  stats: [
    ['+2.4 pp', 'Round-Trip Efficiency'],
    ['30%', 'Smaller Project Footprint'],
    ['USA', 'Manufactured'],
  ],
  partnerTitle: 'We work with leading BESS OEMs to deliver seamless DC integrations.',
  partnerBody: 'Read about our latest integration partnership announcement below.',
  ctaTitle: 'Design your next project with Westhouse Core',
};
