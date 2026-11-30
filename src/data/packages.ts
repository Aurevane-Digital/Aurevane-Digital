import { ServicePackage } from '../types';

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'starter',
    name: 'Essential',
    tagline: 'Turnkey Presence',
    price: '$1,000',
    pricePrefix: 'Starting at',
    priceNum: 1000,
    paymentType: 'One-time project fee',
    turnaround: '7 to 10 Business Days',
    description:
      'An essential bespoke digital foundation for independent contractors ready to establish a professional online presence beyond cookie-cutter templates.',
    bestFor: 'Specialty trades, independent contractors, and growing boutique local service businesses.',
    features: [
      'Bespoke 3-Page Architecture (Home, Services, Contact)',
      'Mobile-First Inquiry & Inspection Form',
      'Performance-Focused Speed Optimization',
      'Foundational Local SEO & Google Schema Markup',
      'High-Resolution Project Gallery',
      'Domain Configuration & SSL Deployment',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    tagline: 'Trade Authority',
    featured: true,
    price: '$1,500',
    pricePrefix: 'Starting at',
    priceNum: 1500,
    paymentType: 'One-time project fee',
    turnaround: '2 to 3 Weeks',
    description:
      'A comprehensive trade authority platform engineered to capture qualified inquiries, establish regional credibility, and position your business above local competitors.',
    bestFor:
      'Established contractors, multi-service businesses, and premium firms looking to expand their regional presence and attract higher-value projects.',
    features: [
      'Bespoke 6 to 8 Page Website Architecture (City Hubs & Trade Specializations)',
      'Custom Interactive Scope & Volume Estimator',
      'Multi-City Local SEO Architecture',
      'Full Website Copywriting & Brand Positioning',
      'Google Analytics 4 & Conversion Event Tracking',
      'Automated Email & SMS Lead Notifications',
      'High-Performance CDN & Optimized Infrastructure',
      'Advanced Project Galleries & Case Study Showcases',
    ],
  },
  {
    id: 'custom',
    name: 'Enterprise',
    tagline: 'Enterprise & Multi-Unit',
    price: "Let's Discuss",
    priceNum: 3500,
    paymentType: 'Custom one-time project quotation',
    turnaround: '4 to 6 Weeks (subject to project scope)',
    description:
      'Bespoke digital ecosystems engineered for complex operations, multi-location businesses, and enterprise-level service providers. Designed to streamline customer experiences and support scalable growth.',
    bestFor:
      'Multi-crew contractors, commercial infrastructure firms, regional franchises, and high-volume service operations.',
    features: [
      'Multi-Location Website & Territory Architecture',
      'Custom Website Functionality',
      'Bespoke Customer Portals (where required)',
      'Advanced Inquiry & Tender Systems',
      'Custom Integrations (separately scoped)',
      'Dedicated Conversion Optimization Strategy',
      'Advanced Performance & Infrastructure Optimization',
      'Priority Technical Support',
    ],
  },
];

export interface AddOnOption {
  id: string;
  name: string;
  price: number;
  pricePrefix?: string;
  custom?: boolean;
  description: string;
  note?: string;
}

export const ADD_ON_OPTIONS: AddOnOption[] = [
  {
    id: 'geo-silos',
    name: 'Local SEO Expansion',
    price: 450,
    description:
      'Five additional location-targeted service pages with unique, useful content, relevant metadata, and internal linking.',
  },
  {
    id: 'estimator-tool',
    name: 'Interactive Project Estimator',
    price: 550,
    pricePrefix: 'Starting at',
    description:
      'Custom interactive calculators and visual project-selection tools designed to help visitors understand project scope and submit more qualified inquiries. Pricing calculations use client-approved pricing rules, and complex functionality requires a custom quotation.',
    note: 'Professional includes one standard Scope & Volume Estimator. This enhancement is for Essential projects, or for additional or more advanced estimators.',
  },
  {
    id: 'copy-revamp',
    name: 'Premium Brand Messaging & Copywriting',
    price: 400,
    description:
      'Professional website copywriting, brand positioning, and service messaging designed to communicate expertise, credibility, and value.',
  },
  {
    id: 'crm-sync',
    name: 'CRM Integration & Lead Routing',
    price: 0,
    custom: true,
    description:
      'Connect website inquiry forms to compatible CRM platforms and automate lead delivery. Scoped and quoted per project.',
  },
];

export interface MonthlyRetainer {
  id: string;
  name: string;
  badge?: string;
  price: string;
  priceSuffix: string;
  description: string;
  includesIntro?: string;
  includes: string[];
  cta: string;
}

export const RETAINER_HEADING = 'Beyond Launch. Built for Growth.';
export const RETAINER_SUBTITLE =
  "A website shouldn't stop working for your business after launch. Through ongoing maintenance, optimization, and search visibility improvements, we help your digital presence continue evolving.";

export const MONTHLY_RETAINERS: MonthlyRetainer[] = [
  {
    id: 'website-care',
    name: 'Website Care',
    price: '$150',
    priceSuffix: '/ month',
    description:
      'Keep your website secure, maintained, and performing reliably with ongoing technical care.',
    includes: [
      'Website Hosting Management',
      'SSL & Security Monitoring',
      'Regular Website Backups',
      'Website Uptime Monitoring',
      'Technical Maintenance',
      'Minor Content & Image Updates',
      'Basic Technical SEO Maintenance',
      'Monthly Website Health Report',
    ],
    cta: 'Inquire About Website Care',
  },
  {
    id: 'growth-seo',
    name: 'Growth & SEO',
    badge: 'Recommended',
    price: '$300',
    priceSuffix: '/ month',
    description:
      'A continuous optimization partnership focused on strengthening organic visibility, improving website performance, and attracting more qualified inquiries.',
    includesIntro: 'Everything in Website Care, plus:',
    includes: [
      'Monthly SEO Optimization',
      'Local Keyword Research',
      'Google Search Console Monitoring',
      'Google Business Profile Optimization',
      'On-Page SEO Improvements',
      'Content Optimization',
      'Conversion Tracking & Performance Analysis',
      'Monthly SEO & Performance Report',
    ],
    cta: 'Inquire About Growth & SEO',
  },
];

export const RETAINER_TERMS =
  'Optional monthly services, billed monthly in advance and separate from website development. Scope and deliverables are defined before commencement. They are ongoing service agreements, not lifetime subscriptions. Domain registration, paid third-party subscriptions, and work outside the agreed scope may incur separate costs. We do not guarantee Google rankings or a specific number of leads, and revisions and content updates are limited to the agreed scope.';

export const PROJECT_PAYMENT_TERMS = [
  'You see your homepage design before any deposit.',
  '50% deposit to initiate the project.',
  'Remaining 50% due before final launch and handover.',
  'Final pricing depends on project scope and requirements.',
];

export const RETAINER_PAYMENT_TERMS = [
  'Billed monthly in advance.',
  'Optional ongoing service agreements.',
  'Scope and deliverables clearly defined before commencement.',
];

export interface PackagesPageTier {
  id: 'growth-partner' | 'professional' | 'essential' | 'enterprise';
  name: string;
  subtitleTag: string;
  badge?: string;
  featured?: boolean;
  price: string;
  subline?: string;
  delivery?: string;
  includes: string[];
  ctaLabel: string;
  ctaTo: string;
}

export const PACKAGES_PAGE_TIERS: PackagesPageTier[] = [
  {
    id: 'growth-partner',
    name: 'Growth Partner',
    subtitleTag: 'Site + Monthly Local SEO',
    badge: 'Recommended',
    featured: true,
    price: '$750 upfront + $350/month',
    subline: '3-month minimum, then month-to-month',
    includes: [
      'Custom-coded website',
      'Google Business Profile optimization',
      'Monthly local SEO work',
      'Monthly performance report',
    ],
    ctaLabel: 'Start Growth Partner',
    ctaTo: '/contact',
  },
  {
    id: 'professional',
    name: 'Professional',
    subtitleTag: 'One-Time Build',
    badge: 'Most Popular',
    price: 'From $1,500 one-time',
    delivery: '2-3 weeks',
    includes: [
      'Custom multi-page website',
      'Quote/lead forms',
      'Local SEO schema',
      'Mobile-first build',
      '100% source code ownership',
    ],
    ctaLabel: 'Start Professional',
    ctaTo: '/contact',
  },
  {
    id: 'essential',
    name: 'Essential',
    subtitleTag: 'One-Time Build',
    price: 'From $1,000 one-time',
    delivery: '7-10 business days',
    includes: [
      'Custom-coded single-page or 3-page website',
      'Mobile-first build',
      'Click-to-call',
      'Quote form',
      'Source code ownership',
    ],
    ctaLabel: 'Start Essential',
    ctaTo: '/contact',
  },
  {
    id: 'enterprise',
    name: 'Enterprise & Multi-Unit',
    subtitleTag: 'Custom Scope',
    price: 'Custom quote',
    delivery: '4-6 weeks',
    includes: [
      'Multi-location website architecture',
      'Custom CRM integrations & lead routing',
      'Tailored conversion & territory strategy',
      '100% source code ownership',
    ],
    ctaLabel: 'Request a Quote',
    ctaTo: '/contact',
  },
];

export const PACKAGES_PAYMENT_NOTE =
  '50% deposit to begin, 50% before launch. No hidden fees. You own your code.';

export interface PackagesAddonCard {
  id: string;
  name: string;
  price: string;
  description: string;
}

export const PACKAGES_ADDONS: PackagesAddonCard[] = [
  {
    id: 'local-seo-expansion',
    name: 'Local SEO Expansion',
    price: '+$450',
    description: 'Five additional city or service-area pages with structured local SEO and internal linking.',
  },
  {
    id: 'interactive-project-estimator',
    name: 'Interactive Project Estimator',
    price: 'from +$550',
    description: 'Custom scope or price calculator configured with your approved pricing rules.',
  },
  {
    id: 'premium-brand-messaging',
    name: 'Premium Brand Messaging & Copywriting',
    price: '+$400',
    description: 'Conversion-focused service messaging and brand copy tailored to your trade.',
  },
  {
    id: 'crm-integration-lead-routing',
    name: 'CRM Integration & Lead Routing',
    price: 'custom quote',
    description: 'Connect website quote forms directly to your CRM and dispatch routing workflow.',
  },
];

export const WEBSITE_CARE_PLAN_CARD = {
  name: 'Website Care Plan',
  price: '$150/month',
  availability: 'Optional on Essential and Professional',
  includes: 'hosting, updates, small edits, uptime monitoring',
  ctaLabel: 'Add Care Plan Inquiry',
  ctaTo: '/contact',
};

export const PACKAGES_FAQS = [
  {
    q: 'What is included in the Growth Partner package?',
    a: 'Growth Partner is $750 upfront + $350/month with a 3-month minimum, then month-to-month. It includes a custom-coded website, Google Business Profile optimization, monthly local SEO work, and a monthly performance report.',
  },
  {
    q: 'How do the Professional and Essential packages compare?',
    a: 'Professional (Most Popular) is from $1,500 one-time with 2-3 weeks delivery and includes a custom multi-page website, quote/lead forms, local SEO schema, a mobile-first build, and 100% source code ownership. Essential is from $1,000 one-time with 7-10 business days delivery and includes a custom-coded single-page or 3-page website, mobile-first build, click-to-call, quote form, and source code ownership.',
  },
  {
    q: 'Is there an ongoing maintenance option for Essential or Professional?',
    a: 'Yes. The Website Care Plan ($150/month) is optional on Essential and Professional and covers hosting, updates, small edits, and uptime monitoring. One-time builds have no mandatory monthly retainer.',
  },
  {
    q: 'How do payment terms work?',
    a: 'You see your homepage design before any deposit. Website builds follow a 50% deposit to begin, 50% before launch schedule with no hidden fees, and you own your code. For Growth Partner, the $350/month plan has a 3-month minimum, then goes month-to-month.',
  },
  {
    q: 'What add-ons or multi-unit options are available?',
    a: 'Available add-ons include Local SEO Expansion (+$450), Interactive Project Estimator (from +$550), Premium Brand Messaging & Copywriting (+$400), and CRM Integration & Lead Routing (custom quote). Larger operations can request an Enterprise & Multi-Unit build (custom quote, 4-6 weeks delivery).',
  },
  {
    q: 'Do you guarantee search rankings or a set number of leads?',
    a: 'No. No agency can guarantee specific Google rankings or a fixed volume of leads. We focus strictly on clean engineering, conversion structure, local SEO deliverables, and transparent monthly reporting.',
  },
];

