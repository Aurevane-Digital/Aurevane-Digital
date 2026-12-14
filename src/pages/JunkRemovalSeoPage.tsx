import React from 'react';
import { ServicePageTemplate, ServiceSection } from '../components/ServicePageTemplate';
import { JUNK_REMOVAL_SEO_FAQS } from '../data/junkRemovalFaqs';

export const JunkRemovalSeoPage: React.FC = () => {

  const sections: ServiceSection[] = [
    {
      h2: 'Google Business Profile & Map Pack Visibility',
      paragraphs: [
        'Effective junk removal SEO starts with your Google Business Profile because the Map Pack sits above standard organic listings for urgent local searches. When a homeowner needs a garage cleared or an old sofa hauled away today, they check nearby map listings first for verified service hours, fleet photos, and clear service details.',
        'We set accurate primary and secondary categories, define realistic truck dispatch boundaries, upload real crew and haul photography, and align profile details with your website schema. Under our Growth subscription ($497/month, 3-month minimum with the first month split 50% to start and 50% before launch), Google Business Profile optimisation is paired directly with your custom website up to 10 pages, ongoing monthly local SEO work, and monthly performance and SEO reporting.',
      ],
      bullets: [
        'Primary and secondary GBP category calibration for hauling intent',
        'Itemized service catalog covering cleanouts, furniture, and appliances',
        'Realistic dispatch boundaries matching where your trucks operate',
        'Consistent Name, Address, and Phone details across site and profile',
      ],
    },
    {
      h2: 'Customer Reviews That Strengthen Local Rankings and Calls',
      paragraphs: [
        'Steady customer reviews support local Map Pack prominence and give homeowners confidence before inviting a crew into their garage or home. A profile with recent, descriptive feedback naturally earns stronger engagement than competitors sitting on old ratings.',
        'We help set up straightforward post-job review request habits—such as direct SMS or QR-code Google review links shared once a driveway is swept—while following FTC and Google rules against gating or paid incentives. Review momentum and profile activity are tracked inside your monthly performance report.',
      ],
      bullets: [
        'One-tap direct Google review links sent after job completion',
        'Guidance for natural, helpful owner replies to every review',
        'Compliance with platform rules (no review gating or incentives)',
        'Authentic customer quotes placed clearly beside mobile quote CTAs',
      ],
    },
    {
      h2: 'Job-Type Service Pages for Higher-Margin Hauls',
      paragraphs: [
        'Grouping every job into one short bulleted list makes it harder for search engines to match your site with specific customer searches. Dedicated job-type service pages let residential homeowners, contractors, and property managers land directly on the capability they need.',
        'We structure clear pages for high-margin hauling categories—such as residential cleanouts, furniture removal, appliance pickup, estate cleanouts, construction debris, yard waste, and commercial cleanouts—each paired with fast click-to-call buttons and smartphone photo quote forms. For an in-depth walkthrough of how pages and GBP connect, read our [local SEO guide for junk removal companies](/blog/local-seo-for-junk-removal-companies).',
      ],
      bullets: [
        'Separate pages for cleanouts, furniture, appliances, and construction debris',
        'Focused headings and metadata matching how local buyers search',
        'Clear item eligibility notes that cut down misqualified calls',
        'Internal links connecting job pages straight to your quote workflow',
      ],
    },
    {
      h2: 'Service-Area Pages Only for Areas You Actually Serve',
      paragraphs: [
        'We only build service-area pages for cities, suburbs, and counties where a client actually dispatches trucks. Creating filler doorway pages for towns you do not serve adds zero value for homeowners and hurts search trust.',
        'Each city or county page features genuinely unique content—covering neighborhood scheduling expectations, local bulky-pickup context, transfer-station or donation drop-off notes, and direct route confirmation. Dedicated location or service-area pages are included in Growth ($497/month for up to 10 total pages), while multi-location territory expansions beyond 10 pages are scoped via a Custom quote on our [packages page](/packages).',
      ],
      bullets: [
        'Pages created strictly for genuine, active truck dispatch areas',
        'Unique local copy on every page with zero duplicate doorway boilerplate',
        'Dedicated location or service-area pages included in Growth ($497/month)',
        'Multi-location territory architectures scoped via Custom quote',
      ],
    },
    {
      h2: 'Transparent Pricing Content That Improves Conversions',
      paragraphs: [
        'Searchers comparing junk removal crews bounce quickly when pricing is hidden behind vague "call for estimate" copy. Publishing clear pricing content helps visitors qualify themselves and improves page engagement signals.',
        'We structure readable pricing sections explaining minimum pickup rates, fractional truck-load tiers (quarter, half, three-quarter, and full load), and heavy-item considerations like concrete or appliances, paired with mobile photo upload forms so prospects convert confidently.',
      ],
      bullets: [
        'Clear explanation of minimum load and fractional truck-bed tiers',
        'Plain-English notes on heavy materials and single-item pickups',
        'Pre-qualified inquiries that save estimators unnecessary drive time',
        'Pricing clarity matched with fast tap-to-call and photo-quote CTAs',
      ],
    },
    {
      h2: 'Responsible Disposal Content That Builds Homeowner Trust',
      paragraphs: [
        'Many property owners want to know where usable furniture, electronics, scrap metal, and yard waste go after your truck pulls away. Explaining your sorting, recycling, and local charity donation practices answers a common pre-booking question while setting independent haulers apart from bare-bones dump runs.',
        'We weave honest, plain-language disposal and donation explanations into your core pages and service guides without exaggerated environmental claims—helping eco-conscious homeowners and estate managers choose your crew with confidence.',
      ],
      bullets: [
        'Clear overview of charity donation and material sorting workflows',
        'Honest notes on appliance, metal, and e-waste recycling drop-offs',
        'Helpful item-handling expectations backed by your real operations',
        'Reinforces trust alongside fast mobile loading and monthly reporting',
      ],
    },
  ];

  const relatedLinks = [
    { label: 'Web Design for Junk Removal Companies', to: '/junk-removal-website-design' },
    { label: 'Website Redesign Services', to: '/website-redesign' },
    { label: 'Transparent Packages & Pricing', to: '/packages' },
    { label: 'Contractor Website Design', to: '/contractor-website-design' },
  ];

  return (
    <ServicePageTemplate
      path="/junk-removal-seo"
      name="Junk Removal SEO Services"
      h1="Junk Removal SEO Services for US Companies"
      intro="Independent hauling operators win their highest-margin estate cleanouts and commercial pulls when nearby customers find them in local search. Our junk removal SEO services align your service pages, Google Business Profile setup, and review workflows to support stronger local rankings so nearby customers find and book your crew directly."
      sections={sections}
      faqs={JUNK_REMOVAL_SEO_FAQS}
      serviceType={[
        'Junk Removal SEO Services',
        'Google Business Profile Optimization',
        'Local SEO for Hauling Companies',
        'Service-Area Page Architecture',
        'Local Search Visibility Strategy',
      ]}
      relatedLinks={relatedLinks}
      relatedGuide={{
        label: 'Local SEO for Junk Removal Companies: Guide',
        to: '/blog/local-seo-for-junk-removal-companies',
      }}
      relatedGuides={[
        {
          label: 'Best Website Design for Junk Removal Companies (2026)',
          to: '/blog/best-website-design-for-junk-removal-companies',
        },
        {
          label: 'What Should a Junk Removal Website Include?',
          to: '/blog/what-should-a-junk-removal-website-include',
        },
        {
          label: 'How Much Does a Junk Removal Website Cost?',
          to: '/blog/how-much-does-a-junk-removal-website-cost',
        },
      ]}
    />
  );
};
