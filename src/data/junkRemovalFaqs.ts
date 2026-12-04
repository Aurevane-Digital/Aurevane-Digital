import { SERVICE_PACKAGES } from './packages';
import { ServiceSchemaFaq } from '../utils/schema';

const essentialPkg = SERVICE_PACKAGES.find((p) => p.id === 'starter') || SERVICE_PACKAGES[0];
const proPkg = SERVICE_PACKAGES.find((p) => p.id === 'professional') || SERVICE_PACKAGES[1];

export const JUNK_REMOVAL_FAQS: ServiceSchemaFaq[] = [
  {
    q: 'How much does a junk removal website cost?',
    a: `Essential one-time builds start at ${essentialPkg.price}, Professional multi-page builds start at ${proPkg.price}, and Enterprise & Multi-Unit sites are custom quoted—each with 100% source code ownership and no mandatory monthly retainer. For operators wanting a custom site plus ongoing monthly SEO, Growth Partner is $750 upfront plus $350/month (3-month minimum, then month-to-month).`,
  },
  {
    q: 'How long does it take to launch a junk removal website?',
    a: `Essential builds launch in ${essentialPkg.turnaround.toLowerCase()}, Professional websites launch in ${proPkg.turnaround.toLowerCase()}, and Enterprise & Multi-Unit platforms take 4 to 6 weeks depending on project scope. You see a free custom homepage mockup before paying any deposit.`,
  },
  {
    q: 'What is included in a junk removal website build?',
    a: 'Every build includes a mobile-first layout, sticky click-to-call triggers, smartphone photo-upload quote forms, visual truck-load pricing sections, residential and commercial service breakdowns, local SEO schema markup, and full domain and code ownership. Professional builds add multi-city pages, full copywriting, and an interactive scope and volume estimator.',
  },
  {
    q: 'Does the website include local SEO for junk removal searches?',
    a: 'Yes. Every website includes clean H1/H2 heading structure, fast mobile load speed, Schema.org Service markup, and Google Business Profile alignment. If you want ongoing monthly local SEO, suburb expansion pages, and review workflows after launch, you can pair your build with our Growth Partner plan or dedicated junk removal SEO services.',
  },
];

export const JUNK_REMOVAL_SEO_FAQS: ServiceSchemaFaq[] = [
  {
    q: 'How does junk removal SEO work alongside website design?',
    a: `A fast, well-structured website is the foundation of local SEO. Our Professional website package starts at ${proPkg.price} (one-time project fee) and includes multi-city local SEO architecture, Schema.org LocalBusiness markup, and brand positioning—with optional Growth & SEO monthly plans available separately on our packages page.`,
  },
  {
    q: 'How long does it take for a junk removal company to rank on Google Maps?',
    a: 'Initial improvements from Google Business Profile optimization and technical site speed fixes often appear within three to six weeks. Dominating competitive suburban map packs typically requires two to three months of consistent customer reviews and localized service-area authority.',
  },
  {
    q: 'Do you create individual pages for every town in our service territory?',
    a: 'We create structured county and regional suburban hubs tailored to your highest-margin territories. Rather than generating dozens of low-quality doorway pages that search engines penalize, we build substantive, localized pages that genuinely help local homeowners and rank safely.',
  },
  {
    q: 'Can we track how many phone calls and form submissions come from SEO?',
    a: 'Yes. We implement Google Analytics 4 conversion tracking for all click-to-call buttons, quote forms, and booking tools, and can integrate dedicated call tracking numbers to measure exact phone lead volume.',
  },
  {
    q: 'Why is website speed so important for local junk removal search rankings?',
    a: 'Google explicitly incorporates mobile page speed and Core Web Vitals into local rankings. More importantly, urgent junk removal customers frequently abandon websites that take longer than three seconds to load, making speed a direct driver of booked jobs.',
  },
];
