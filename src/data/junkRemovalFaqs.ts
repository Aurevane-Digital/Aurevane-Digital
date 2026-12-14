import { SUBSCRIPTION_PLANS } from './packages';
import { ServiceSchemaFaq } from '../utils/schema';

const essentialPlan = SUBSCRIPTION_PLANS.find((p) => p.id === 'essential') || SUBSCRIPTION_PLANS[0];
const growthPlan = SUBSCRIPTION_PLANS.find((p) => p.id === 'growth') || SUBSCRIPTION_PLANS[1];

export const JUNK_REMOVAL_FAQS: ServiceSchemaFaq[] = [
  {
    q: 'How much does a junk removal website subscription cost?',
    a: `Essential is ${essentialPlan.priceLabel}/month (up to 5 pages, professional copywriting, hosting, SSL, forms, basic on-page SEO, and 5 small edits per month) and Growth is ${growthPlan.priceLabel}/month (up to 10 pages, Google Business Profile optimisation, ongoing monthly local SEO, dedicated location pages, and 10 small edits per month). Multi-location or CRM-integrated builds are available via Custom quote. Both Essential and Growth carry a 3-month minimum, with the first month split 50% to start and 50% before launch.`,
  },
  {
    q: 'What is included with a managed junk removal website?',
    a: 'Every plan includes custom mobile-responsive design, copywriting, hosting and SSL, domain connection, contact and quote request forms, click-to-call buttons, Google Analytics and Search Console setup, ongoing maintenance and security, monthly website edits, and a monthly performance report.',
  },
  {
    q: 'What pages does a junk removal website need?',
    a: 'Most hauling sites convert best with dedicated sections or pages for residential junk removal, furniture and appliance removal, estate cleanouts, construction debris, commercial cleanouts, transparent load guidance, and your local service area.',
  },
  {
    q: 'Are your junk removal websites mobile-friendly?',
    a: 'Yes. Every website is built mobile-first from custom code so it loads cleanly over cellular connections, puts click-to-call buttons where thumbs reach easily, and gives customers simple quote request forms.',
  },
  {
    q: 'Is local SEO included in the subscription?',
    a: `Essential (${essentialPlan.priceLabel}/month) includes basic on-page SEO plus Google Analytics and Search Console setup. Growth (${growthPlan.priceLabel}/month) expands up to 10 pages with dedicated location or service-area pages, Google Business Profile optimisation, ongoing monthly local SEO work, monthly content and SEO updates, call and form conversion tracking, and a monthly performance and SEO report.`,
  },
];

export const JUNK_REMOVAL_SEO_FAQS: ServiceSchemaFaq[] = [
  {
    q: 'How does junk removal SEO work alongside website design?',
    a: `A fast, well-structured website is the foundation of local search rankings. Our Essential plan (${essentialPlan.priceLabel}/month) handles core site structure and basic on-page SEO, while our Growth plan (${growthPlan.priceLabel}/month, 3-month minimum) bundles up to 10 custom pages with Google Business Profile optimisation, dedicated location pages, and ongoing monthly local SEO work.`,
  },
  {
    q: 'How long does it take for a junk removal company to rank on Google Maps?',
    a: 'Initial improvements from Google Business Profile optimisation and clean on-page structure often appear over the first several weeks, while competitive Map Pack visibility depends on steady reviews, accurate service-area pages, and consistent monthly work—with no guaranteed ranking positions.',
  },
  {
    q: 'Do you create individual pages for cities in our service territory?',
    a: `Yes. Growth (${growthPlan.priceLabel}/month) expands your website up to 10 custom pages, including dedicated location or service-area pages written around the suburbs and counties your trucks actually cover. Multi-territory operations beyond 10 pages can be scoped via a Custom quote.`,
  },
  {
    q: 'Can we track how many phone calls and form submissions come from SEO?',
    a: 'Yes. Essential includes Google Analytics and Search Console setup with a monthly performance report, and Growth adds call and form conversion tracking alongside a monthly performance and SEO report.',
  },
  {
    q: 'Why is website speed so important for local junk removal search rankings?',
    a: 'Fast mobile performance supports search usability and keeps urgent homeowners on your site instead of bouncing back to Google Maps when comparing hauling crews on cellular data.',
  },
];
