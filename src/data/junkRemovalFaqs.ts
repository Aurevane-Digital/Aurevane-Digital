import { SERVICE_PACKAGES } from './packages';
import { ServiceSchemaFaq } from '../utils/schema';

const essentialPkg = SERVICE_PACKAGES.find((p) => p.id === 'starter') || SERVICE_PACKAGES[0];
const proPkg = SERVICE_PACKAGES.find((p) => p.id === 'professional') || SERVICE_PACKAGES[1];

export const JUNK_REMOVAL_FAQS: ServiceSchemaFaq[] = [
  {
    q: 'How much does a junk removal website cost?',
    a: `Essential builds start at ${essentialPkg.price} one-time, Professional multi-page builds start at ${proPkg.price} one-time, and Enterprise & Multi-Unit sites are custom quoted—all with 100% source code ownership and zero hidden fees. For operators wanting a website plus ongoing local SEO, Growth Partner is $750 upfront plus $350/month (3-month minimum, then month-to-month). You see your homepage design before paying any deposit.`,
  },
  {
    q: 'How long does it take to build a junk removal website?',
    a: `Essential builds launch in 7-10 business days, Professional multi-page builds deliver in 2-3 weeks, and Enterprise & Multi-Unit platforms take 4-6 weeks depending on scope. Payment is split 50% deposit to begin and 50% before launch after you approve your initial homepage mockup.`,
  },
  {
    q: 'What pages does a junk removal website need?',
    a: 'Most hauling sites convert best with dedicated pages or clear sections for residential junk removal, furniture removal, appliance removal, estate cleanouts, construction debris removal, yard waste removal, commercial junk removal, transparent pricing, and your actual service area.',
  },
  {
    q: 'Are your junk removal websites mobile-friendly?',
    a: 'Yes. Every website is built mobile-first from custom code so it loads fast over cellular connections, places click-to-call buttons on every page, and supports a smartphone photo-based quote form for quick load estimates.',
  },
  {
    q: 'Is SEO included with the website build?',
    a: 'Every Essential and Professional build includes foundational local SEO structure and schema markup out of the box. If you want five additional city or service-area pages, you can add Local SEO Expansion (+$450), or choose Growth Partner ($750 upfront + $350/month) for Google Business Profile optimization, monthly local SEO work, and monthly performance reporting.',
  },
];

export const JUNK_REMOVAL_SEO_FAQS: ServiceSchemaFaq[] = [
  {
    q: 'How does junk removal SEO work alongside website design?',
    a: `A fast, well-structured website is the foundation of local search rankings. Our Professional one-time website build starts at ${proPkg.price} with multi-page structure and local SEO schema, while our Growth Partner plan ($750 upfront + $350/month, 3-month minimum) bundles a custom-coded website with Google Business Profile optimization and ongoing monthly local SEO work.`,
  },
  {
    q: 'How long does it take for a junk removal company to rank on Google Maps?',
    a: 'Initial improvements from Google Business Profile optimization and technical site speed fixes often appear within several weeks. Building stronger Map Pack visibility in competitive suburbs typically requires consistent customer reviews, accurate service pages, and sustained monthly local SEO work.',
  },
  {
    q: 'Do you create individual pages for every town in our service territory?',
    a: 'We build service-area pages strictly for cities, suburbs, and counties your trucks actually serve—each written with genuinely unique local content. Our Local SEO Expansion add-on (+$450) adds five targeted city or service-area pages without thin duplicate doorway copy.',
  },
  {
    q: 'Can we track how many phone calls and form submissions come from SEO?',
    a: 'Yes. We track quote form submissions, click-to-call taps, and local search performance, and Growth Partner clients receive a monthly performance report showing progress clearly.',
  },
  {
    q: 'Why is website speed so important for local junk removal search rankings?',
    a: 'Fast mobile performance supports search usability and keeps urgent homeowners on your site instead of bouncing back to Google Maps when comparing hauling crews on cellular data.',
  },
];
