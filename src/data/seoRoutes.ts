import { BLOG_POSTS } from './posts';

export type SeoRoute = {
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  links?: { label: string; to: string }[];
  noindex?: boolean;
};

const BASE_SEO_ROUTES: SeoRoute[] = [
  {
    path: '/',
    title: 'Home Service Web Design | Aurevane Digital',
    description:
      'Fast, custom websites for home service businesses, contractors and junk removal fleets across the US. See packages or get a free mockup.',
    h1: 'Blue Collar Business Website Design That Generates Leads',
    intro:
      'Aurevane Digital builds custom, mobile-friendly websites for contractors, trades, home-service companies and junk removal businesses across the United States.',
    links: [
      { label: 'Industries', to: '/industries' },
      { label: 'Excavation Company Website Design', to: '/excavation-company-website-design' },
      { label: 'Web Design for Junk Removal Companies', to: '/junk-removal-website-design' },
      { label: 'SEO for Junk Removal Companies', to: '/junk-removal-seo' },
      { label: 'Septic Contractor Website Design', to: '/septic-contractor-website-design' },
      { label: 'Land Clearing Website Design', to: '/land-clearing-website-design' },
      { label: 'Fence Company Website Design', to: '/fence-company-website-design' },
      { label: 'Mobile Detailing Website Design', to: '/mobile-detailing-website-design' },
      { label: 'Electrical Contractor Website Design', to: '/electrical-contractor-website-design' },
      { label: 'Roofing Website Design', to: '/roofing-website-design' },
      { label: 'Contractor Website Design', to: '/contractor-website-design' },
      { label: 'Home Services Website Design', to: '/home-services-website-design' },
      { label: 'General Contractor Website Design', to: '/general-contractor-website-design' },
      { label: 'Plumbing & HVAC Website Design', to: '/plumbing-hvac-website-design' },
      { label: 'Landscaping Website Design', to: '/landscaping-website-design' },
      { label: 'Website Redesign', to: '/website-redesign' },
      { label: 'Blog', to: '/blog' },
      { label: 'Our Work', to: '/our-work' },
      { label: 'Packages', to: '/packages' },
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/our-work',
    title: 'Contractor Website Portfolio | Aurevane Digital',
    description:
      'Explore five concept website designs for roofing, junk removal, excavation, electrical, and structural steel firms. View packages or request a quote.',
    h1: 'Contractor Websites Built for High-Ticket Bids.',
    intro:
      'Every digital build below is engineered specifically for home service and trade contractors where average job values range from $5,000 to $100,000+.',
    links: [
      { label: 'Packages', to: '/packages' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/packages',
    title: 'Managed Website Subscriptions & Pricing | Aurevane',
    description:
      'Managed website subscriptions for contractors and home service businesses: Essential ($297/month), Growth ($497/month), and Custom quotes.',
    h1: 'Managed Website Subscriptions & Pricing',
    intro:
      'Essential ($297/month), Growth ($497/month), and Custom managed website subscriptions with hosting, copywriting, maintenance, and monthly edits included.',
    links: [
      { label: 'Our Work', to: '/our-work' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/about',
    title: 'About Our Web Design Studio | Aurevane Digital',
    description:
      'Learn how Aurevane Digital builds high-converting websites for trade contractors across the US. Explore packages or request a free consultation.',
    h1: 'Architectural Rigor for the Modern Trades.',
    intro:
      'Aurevane Digital crafts bespoke digital platforms with the same architectural precision, structural integrity, and enduring standards contractors bring to their physical job sites.',
    links: [
      { label: 'Our Work', to: '/our-work' },
      { label: 'Packages', to: '/packages' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/contact',
    title: 'Contact & Free Website Audit | Aurevane Digital',
    description:
      'Start a custom contractor website project with Aurevane Digital or request a complimentary diagnostic website audit. Send your inquiry today.',
    h1: 'Contact Aurevane Digital – Get a Custom Website for Your Home Service Business',
    intro:
      'Tell us about your organization and target timeline, or request a complimentary diagnostic audit of your current contractor website.',
    links: [
      { label: 'Packages', to: '/packages' },
      { label: 'Our Work', to: '/our-work' },
    ],
  },
  {
    path: '/contractor-website-design',
    title: 'Contractor Website Design | Aurevane Digital',
    description:
      'Custom contractor website design for roofers, remodelers, excavators, and builders across the US. Managed plans from $297/month. Get a free mockup.',
    h1: 'Contractor Website Design Built to Win More Bids',
    intro:
      'Aurevane Digital designs custom, high-converting websites for trade contractors across the United States. We build digital platforms engineered to showcase craftsmanship, eliminate bidding friction, and capture commercial and residential contracts.',
    links: [
      { label: 'General Contractor Website Design', to: '/general-contractor-website-design' },
      { label: 'Roofing Website Design', to: '/roofing-website-design' },
      { label: 'Plumbing & HVAC Website Design', to: '/plumbing-hvac-website-design' },
      { label: 'Fence Company Website Design', to: '/fence-company-website-design' },
      { label: 'Landscaping Website Design', to: '/landscaping-website-design' },
      { label: 'Excavation Company Website Design', to: '/excavation-company-website-design' },
      { label: 'Electrical Contractor Website Design', to: '/electrical-contractor-website-design' },
      { label: 'Home Services Website Design', to: '/home-services-website-design' },
      { label: 'Web Design for Junk Removal Companies', to: '/junk-removal-website-design' },
      { label: 'How Much Does a Contractor Website Cost? (2026)', to: '/blog/how-much-does-a-contractor-website-cost' },
      { label: 'Why Contractors Need a Project Gallery', to: '/blog/why-contractors-need-a-project-gallery' },
      { label: 'Best Website Design for Junk Removal Companies (2026)', to: '/blog/best-website-design-for-junk-removal-companies' },
      { label: 'Packages', to: '/packages' },
      { label: 'Our Work', to: '/our-work' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/home-services-website-design',
    title: 'Home Services Website Design | Aurevane Digital',
    description:
      'Mobile-first websites for plumbers, HVAC, electricians, and landscapers that turn visits into booked calls. Plans from $297/month. Free mockup.',
    h1: 'Home Services Website Design That Fills Your Calendar',
    intro:
      'Custom digital platforms built for home service and trade companies across the United States. Designed to turn mobile visitors into immediate phone calls, qualified quote requests, and booked service appointments.',
    links: [
      { label: 'Plumbing & HVAC Website Design', to: '/plumbing-hvac-website-design' },
      { label: 'Roofing Website Design', to: '/roofing-website-design' },
      { label: 'Fence Company Website Design', to: '/fence-company-website-design' },
      { label: 'Landscaping Website Design', to: '/landscaping-website-design' },
      { label: 'Electrical Contractor Website Design', to: '/electrical-contractor-website-design' },
      { label: 'Mobile Detailing Website Design', to: '/mobile-detailing-website-design' },
      { label: 'Contractor Website Design', to: '/contractor-website-design' },
      { label: 'Web Design for Junk Removal Companies', to: '/junk-removal-website-design' },
      { label: 'Emergency vs. Planned Job Website Design', to: '/blog/emergency-vs-planned-job-website-design-for-contractors' },
      { label: 'How Much Does a Contractor Website Cost? (2026)', to: '/blog/how-much-does-a-contractor-website-cost' },
      { label: 'Packages', to: '/packages' },
      { label: 'Our Work', to: '/our-work' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/junk-removal-website-design',
    title: 'Website Design for Junk Removal Companies | Aurevane Digital',
    description:
      'Custom websites for junk removal companies, built to turn visitors into quote requests. Fast, mobile-first, with managed plans from $297/month.',
    h1: 'Website Design for Junk Removal Companies That Books More Pickups',
    intro:
      'Custom web design and website design for junk removal companies across the United States. Pair smartphone photo quote forms, visual truck-load pricing, and instant tap-to-call dispatch to win higher-margin cleanouts away from national franchises.',
    links: [
      { label: 'SEO for Junk Removal Companies', to: '/junk-removal-seo' },
      { label: 'Industries Hub', to: '/industries' },
      { label: 'Excavation Company Website Design', to: '/excavation-company-website-design' },
      { label: 'Land Clearing Website Design', to: '/land-clearing-website-design' },
      { label: 'Best Website Design for Junk Removal Companies (2026)', to: '/blog/best-website-design-for-junk-removal-companies' },
      { label: 'What Should a Junk Removal Website Include?', to: '/blog/what-should-a-junk-removal-website-include' },
      { label: 'How Much Does a Junk Removal Website Cost?', to: '/blog/how-much-does-a-junk-removal-website-cost' },
      { label: 'Local SEO for Junk Removal Companies: Guide', to: '/blog/local-seo-for-junk-removal-companies' },
      { label: 'Packages', to: '/packages' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/junk-removal-seo',
    title: 'Junk Removal SEO Services for US Companies | Aurevane Digital',
    description:
      'SEO built for junk removal companies: service pages, Google Business Profile setup and local rankings that help nearby customers find and book you.',
    h1: 'Junk Removal SEO Services for US Companies',
    intro:
      'Independent hauling operators win their highest-margin estate cleanouts and commercial pulls when nearby customers find them in local search. Our junk removal SEO services align your service pages, Google Business Profile setup, and review workflows to support stronger local rankings so nearby customers find and book your crew directly.',
    links: [
      { label: 'Web Design for Junk Removal Companies', to: '/junk-removal-website-design' },
      { label: 'Website Redesign', to: '/website-redesign' },
      { label: 'Contractor Website Design', to: '/contractor-website-design' },
      { label: 'Local SEO for Junk Removal Companies: Guide', to: '/blog/local-seo-for-junk-removal-companies' },
      { label: 'Best Website Design for Junk Removal Companies (2026)', to: '/blog/best-website-design-for-junk-removal-companies' },
      { label: 'What Should a Junk Removal Website Include?', to: '/blog/what-should-a-junk-removal-website-include' },
      { label: 'How Much Does a Junk Removal Website Cost?', to: '/blog/how-much-does-a-junk-removal-website-cost' },
      { label: 'Packages', to: '/packages' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/website-redesign',
    title: 'Service Website Redesign | Aurevane Digital',
    description:
      'Upgrade your contractor or junk removal website into a fast, mobile-first build without losing Google rankings. From $297/month. Free mockup.',
    h1: 'Website Redesign for Service Businesses',
    intro:
      'Outdated templates and slow plugin stacks quietly push urgent mobile homeowners straight toward local competitors. We rebuild contractor, home-service, and hauling websites from clean custom code—mapping 301 redirects and preserving hard-earned rankings while transforming mobile speed and quote conversion.',
    links: [
      { label: 'Contractor Website Design', to: '/contractor-website-design' },
      { label: 'Home Services Website Design', to: '/home-services-website-design' },
      { label: 'Web Design for Junk Removal Companies', to: '/junk-removal-website-design' },
      { label: 'SEO for Junk Removal Companies', to: '/junk-removal-seo' },
      { label: 'How Much Does a Contractor Website Cost? (2026)', to: '/blog/how-much-does-a-contractor-website-cost' },
      { label: 'Local SEO for Junk Removal Companies: 2026 Guide', to: '/blog/local-seo-for-junk-removal-companies' },
      { label: 'What Should a Junk Removal Website Include?', to: '/blog/what-should-a-junk-removal-website-include' },
      { label: 'How Much Does a Junk Removal Website Cost?', to: '/blog/how-much-does-a-junk-removal-website-cost' },
      { label: 'Packages', to: '/packages' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/excavation-company-website-design',
    title: 'Excavation Website Design | Aurevane Digital',
    description:
      'Custom websites for excavation contractors that bring in more bid requests and calls. Managed website plans from $297/month. Get a free mockup.',
    h1: 'Excavation Company Website Design Built to Win More Bid Requests',
    intro:
      'Custom excavation company website design for grading, trenching, foundation prep, and site-work contractors across the United States. Built to prove machine capacity, accept civil plans online, and convert commercial estimators into qualified bid calls.',
    links: [
      { label: 'Industries Hub', to: '/industries' },
      { label: 'Land Clearing Website Design', to: '/land-clearing-website-design' },
      { label: 'Septic Contractor Website Design', to: '/septic-contractor-website-design' },
      { label: 'How Much Does a Contractor Website Cost? (2026)', to: '/blog/how-much-does-a-contractor-website-cost' },
      { label: 'Why Contractors Need a Project Gallery', to: '/blog/why-contractors-need-a-project-gallery' },
      { label: 'Packages', to: '/packages' },
      { label: 'Our Work', to: '/our-work' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/electrical-contractor-website-design',
    title: 'Electrical Contractor Web Design | Aurevane Digital',
    description:
      'Licensed-and-insured trust design, emergency call buttons and service pages built for electrical contractors. From $297/month. Free mockup.',
    h1: 'Electrical Contractor Website Design That Brings In Service Calls',
    intro:
      'High-trust electrical contractor website design built for licensed residential electricians and commercial MEP teams across the United States. Combine state license credentials, 24/7 emergency call triggers, and structured panel or commercial RFP forms.',
    links: [
      { label: 'Industries Hub', to: '/industries' },
      { label: 'Roofing Website Design', to: '/roofing-website-design' },
      { label: 'Septic Contractor Website Design', to: '/septic-contractor-website-design' },
      { label: 'Emergency vs. Planned Job Website Design', to: '/blog/emergency-vs-planned-job-website-design-for-contractors' },
      { label: 'How Much Does a Contractor Website Cost? (2026)', to: '/blog/how-much-does-a-contractor-website-cost' },
      { label: 'Packages', to: '/packages' },
      { label: 'Our Work', to: '/our-work' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/general-contractor-website-design',
    title: 'General Contractor Web Design | Aurevane Digital',
    description:
      'Custom websites for general contractors, builders, and design-build remodelers focused on project proof and bids. From $297/month. Free mockup.',
    h1: 'General Contractor Website Design That Wins More Projects',
    intro:
      'Custom websites for general contractors, builders, remodelers and design-build firms across the United States, engineered around architectural project case studies, pre-qualified estimate forms, and verifiable licensing trust.',
    links: [
      { label: 'Contractor Website Design', to: '/contractor-website-design' },
      { label: 'Roofing Website Design', to: '/roofing-website-design' },
      { label: 'Plumbing & HVAC Website Design', to: '/plumbing-hvac-website-design' },
      { label: 'Fence Company Website Design', to: '/fence-company-website-design' },
      { label: 'Landscaping Website Design', to: '/landscaping-website-design' },
      { label: 'Excavation Company Website Design', to: '/excavation-company-website-design' },
      { label: 'Electrical Contractor Website Design', to: '/electrical-contractor-website-design' },
      { label: 'Why Contractors Need a Project Gallery', to: '/blog/why-contractors-need-a-project-gallery' },
      { label: 'How Much Does a Contractor Website Cost? (2026)', to: '/blog/how-much-does-a-contractor-website-cost' },
      { label: 'Packages', to: '/packages' },
      { label: 'Our Work', to: '/our-work' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/mobile-detailing-website-design',
    title: 'Mobile Detailing Website Design | Aurevane Digital',
    description:
      'Booking-ready websites for mobile detailers with package pricing, before/after galleries and service areas. From $297/month. Get a free mockup.',
    h1: 'Mobile Detailing Website Design With Package Booking Built In',
    intro:
      'Booking-ready mobile detailing website design for independent detail vans, paint correction specialists, and ceramic coating studios across the United States, showcasing vehicle pricing tiers and ZIP-code route zones.',
    links: [
      { label: 'Industries Hub', to: '/industries' },
      { label: 'Web Design for Junk Removal Companies', to: '/junk-removal-website-design' },
      { label: 'Roofing Website Design', to: '/roofing-website-design' },
      { label: 'Why Contractors Need a Project Gallery', to: '/blog/why-contractors-need-a-project-gallery' },
      { label: 'How Much Does a Contractor Website Cost? (2026)', to: '/blog/how-much-does-a-contractor-website-cost' },
      { label: 'Packages', to: '/packages' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/roofing-website-design',
    title: 'Roofing Website Design | Aurevane Digital',
    description:
      'Roofing websites built for storm season: inspection booking, insurance-claim pages and project galleries. From $297/month. Get a free mockup.',
    h1: 'Roofing Website Design Built for Storm Calls and Full Replacements',
    intro:
      'High-converting roofing website design engineered for residential and commercial roofers across the United States. Combine storm-season inspection booking, insurance-claim guides, and urgent leak tap-to-call triggers.',
    links: [
      { label: 'Industries Hub', to: '/industries' },
      { label: 'Fence Company Website Design', to: '/fence-company-website-design' },
      { label: 'Electrical Contractor Website Design', to: '/electrical-contractor-website-design' },
      { label: 'Emergency vs. Planned Job Website Design', to: '/blog/emergency-vs-planned-job-website-design-for-contractors' },
      { label: 'Why Contractors Need a Project Gallery', to: '/blog/why-contractors-need-a-project-gallery' },
      { label: 'Packages', to: '/packages' },
      { label: 'Our Work', to: '/our-work' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/industries',
    title: 'Trade Web Design Industries | Aurevane Digital',
    description:
      'Explore custom website design for excavation, junk removal, septic, land clearing, fence, detailing, electrical, and roofing. Get a free mockup.',
    h1: 'Website Design Built Around Each Blue-Collar Industry',
    intro:
      'Explore custom website design across our eight core blue-collar and contractor trades—built for phone calls, qualified quotes, and managed monthly care.',
    links: [
      { label: 'Excavation Company Website Design', to: '/excavation-company-website-design' },
      { label: 'Web Design for Junk Removal Companies', to: '/junk-removal-website-design' },
      { label: 'Septic Contractor Website Design', to: '/septic-contractor-website-design' },
      { label: 'Land Clearing Website Design', to: '/land-clearing-website-design' },
      { label: 'Fence Company Website Design', to: '/fence-company-website-design' },
      { label: 'Mobile Detailing Website Design', to: '/mobile-detailing-website-design' },
      { label: 'Electrical Contractor Website Design', to: '/electrical-contractor-website-design' },
      { label: 'Roofing Website Design', to: '/roofing-website-design' },
      { label: 'Contractor Website Design', to: '/contractor-website-design' },
      { label: 'General Contractor Website Design', to: '/general-contractor-website-design' },
      { label: 'Plumbing & HVAC Website Design', to: '/plumbing-hvac-website-design' },
      { label: 'Landscaping Website Design', to: '/landscaping-website-design' },
      { label: 'Home Services Website Design', to: '/home-services-website-design' },
      { label: 'SEO for Junk Removal Companies', to: '/junk-removal-seo' },
      { label: 'Website Redesign', to: '/website-redesign' },
      { label: 'Blog Guides', to: '/blog' },
      { label: 'Packages', to: '/packages' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/septic-contractor-website-design',
    title: 'Septic Contractor Web Design | Aurevane Digital',
    description:
      'Websites for septic pumping, inspection and installation companies that turn emergency searches into calls. From $297/month. Get a free mockup.',
    h1: 'Septic Contractor Website Design Built to Capture Emergency Calls',
    intro:
      'Conversion-driven septic contractor website design for septic pumping, tank inspection, drain-field repair, and new system installation companies across the United States.',
    links: [
      { label: 'Industries Hub', to: '/industries' },
      { label: 'Excavation Company Website Design', to: '/excavation-company-website-design' },
      { label: 'Land Clearing Website Design', to: '/land-clearing-website-design' },
      { label: 'Emergency vs. Planned Job Website Design', to: '/blog/emergency-vs-planned-job-website-design-for-contractors' },
      { label: 'How Much Does a Contractor Website Cost? (2026)', to: '/blog/how-much-does-a-contractor-website-cost' },
      { label: 'Packages', to: '/packages' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/land-clearing-website-design',
    title: 'Land Clearing Website Design | Aurevane Digital',
    description:
      'Custom websites for land clearing and forestry mulching companies with project galleries and quote requests. From $297/month. Get a free mockup.',
    h1: 'Land Clearing Website Design That Brings In Acreage Quote Requests',
    intro:
      'Bespoke land clearing website design for forestry mulching, brush clearing, lot preparation, and right-of-way crews across the United States.',
    links: [
      { label: 'Industries Hub', to: '/industries' },
      { label: 'Excavation Company Website Design', to: '/excavation-company-website-design' },
      { label: 'Fence Company Website Design', to: '/fence-company-website-design' },
      { label: 'Why Contractors Need a Project Gallery', to: '/blog/why-contractors-need-a-project-gallery' },
      { label: 'How Much Does a Contractor Website Cost? (2026)', to: '/blog/how-much-does-a-contractor-website-cost' },
      { label: 'Packages', to: '/packages' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/fence-company-website-design',
    title: 'Fence Company Website Design | Aurevane Digital',
    description:
      'Websites for fence installers with material galleries, estimate forms and local service pages. Managed plans from $297/month. Get a free mockup.',
    h1: 'Fence Company Website Design Built to Turn Yard Searches Into Estimates',
    intro:
      'Custom mobile-first fence company website design for wood privacy, vinyl, ornamental aluminum, chain-link, and commercial gate installers—built with emergency repair tap-to-call triggers, linear-footage quote forms, and material project galleries.',
    links: [
      { label: 'Industries Hub', to: '/industries' },
      { label: 'Land Clearing Website Design', to: '/land-clearing-website-design' },
      { label: 'Landscaping Website Design', to: '/landscaping-website-design' },
      { label: 'Roofing Website Design', to: '/roofing-website-design' },
      { label: 'Why Contractors Need a Project Gallery', to: '/blog/why-contractors-need-a-project-gallery' },
      { label: 'How Much Does a Contractor Website Cost? (2026)', to: '/blog/how-much-does-a-contractor-website-cost' },
      { label: 'Packages', to: '/packages' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/landscaping-website-design',
    title: 'Landscaping Website Design | Aurevane Digital',
    description:
      'Mobile-first landscaping and hardscape contractor websites with urgent call paths, quote funnels, and local SEO. From $297/month. Free mockup.',
    h1: 'Landscaping Website Design Built for Design-Build and Hardscape Leads',
    intro:
      'Mobile-first websites for landscaping, hardscaping, and drainage contractors across the United States—combining urgent tap-to-call dispatch, planned project quote funnels, before-and-after yard galleries, and local SEO structure.',
    links: [
      { label: 'Fence Company Website Design', to: '/fence-company-website-design' },
      { label: 'Excavation Company Website Design', to: '/excavation-company-website-design' },
      { label: 'Home Services Website Design', to: '/home-services-website-design' },
      { label: 'Why Contractors Need a Project Gallery', to: '/blog/why-contractors-need-a-project-gallery' },
      { label: 'Emergency vs. Planned Job Website Design', to: '/blog/emergency-vs-planned-job-website-design-for-contractors' },
      { label: 'Packages', to: '/packages' },
      { label: 'Our Work', to: '/our-work' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/plumbing-hvac-website-design',
    title: 'Plumbing & HVAC Website Design | Aurevane Digital',
    description:
      'Mobile-first plumbing and HVAC websites with emergency dispatch calls, quote funnels, and local SEO built in. From $297/month. Free mockup.',
    h1: 'Plumbing & HVAC Website Design Built for Urgent Dispatch and Replacements',
    intro:
      'Mobile-first websites for plumbing, heating, and cooling contractors across the United States—combining emergency tap-to-call paths, planned system quote funnels, before-and-after installation galleries, and local SEO structure.',
    links: [
      { label: 'Electrical Contractor Website Design', to: '/electrical-contractor-website-design' },
      { label: 'Home Services Website Design', to: '/home-services-website-design' },
      { label: 'Emergency vs. Planned Job Website Design', to: '/blog/emergency-vs-planned-job-website-design-for-contractors' },
      { label: 'Why Contractors Need a Project Gallery', to: '/blog/why-contractors-need-a-project-gallery' },
      { label: 'Packages', to: '/packages' },
      { label: 'Our Work', to: '/our-work' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/blog',
    title: 'Contractor Website & SEO Blog | Aurevane Digital',
    description:
      'Practical guides on contractor website design, junk removal SEO, website costs, and local search rankings. Read a guide or request a free audit.',
    h1: 'Website & SEO Guides for Contractors and Junk Removal Companies',
    intro:
      'Actionable guides, pricing breakdowns, and local search strategies engineered for contractors and junk removal businesses across the United States.',
    links: [
      ...BLOG_POSTS.map((post) => ({
        label: post.title,
        to: `/blog/${post.slug}`,
      })),
      { label: 'Contractor Website Design', to: '/contractor-website-design' },
      { label: 'Home Services Website Design', to: '/home-services-website-design' },
      { label: 'Web Design for Junk Removal Companies', to: '/junk-removal-website-design' },
      { label: 'SEO for Junk Removal Companies', to: '/junk-removal-seo' },
      { label: 'Website Redesign', to: '/website-redesign' },
      { label: 'Packages', to: '/packages' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | Aurevane Digital',
    description:
      'Privacy Policy for Aurevane Digital explaining form submissions, analytics opt-out controls, Global Privacy Control, and your data rights.',
    h1: 'Privacy Policy',
    intro:
      'How Aurevane Digital collects, processes, and protects enquiry data submitted through this website, and how analytics opt-out and Global Privacy Control work.',
    links: [
      { label: 'Terms of Engagement', to: '/terms' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    path: '/terms',
    title: 'Terms of Engagement | Aurevane Digital',
    description:
      'Terms of Engagement for Aurevane Digital covering website use, managed subscription billing, 3-month minimum, and cancellation terms.',
    h1: 'Terms of Engagement',
    intro:
      'Website terms of use, managed website subscription billing, 3-month minimum, email cancellation terms, and legal notices for Aurevane Digital.',
    links: [
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Packages', to: '/packages' },
      { label: 'Contact', to: '/contact' },
    ],
  },
];

const blogPostRoutes: SeoRoute[] = BLOG_POSTS.map((post) => ({
  path: `/blog/${post.slug}`,
  title: post.fullTitle,
  description: post.description,
  h1: post.title,
  intro: post.intro || post.description,
  links: [
    ...post.relatedLinks,
    { label: 'All Blog Guides', to: '/blog' },
    { label: 'Direct Project Inquiry', to: '/contact' },
  ],
}));

export const SEO_ROUTES: SeoRoute[] = [...BASE_SEO_ROUTES, ...blogPostRoutes];

export function getSeo(path: string): SeoRoute {
  const match = SEO_ROUTES.find((r) => r.path === path);
  if (match) {
    return match;
  }
  return SEO_ROUTES[0];
}
