import React from 'react';
import { ServicePageTemplate, ServiceSection } from '../components/ServicePageTemplate';
import { SUBSCRIPTION_PLANS } from '../data/packages';

export const WebsiteRedesignPage: React.FC = () => {
  const essentialPlan = SUBSCRIPTION_PLANS.find((p) => p.id === 'essential') || SUBSCRIPTION_PLANS[0];
  const growthPlan = SUBSCRIPTION_PLANS.find((p) => p.id === 'growth') || SUBSCRIPTION_PLANS[1];
  const essentialRate = `${essentialPlan.priceLabel}${essentialPlan.period}`;
  const growthRate = `${growthPlan.priceLabel}${growthPlan.period}`;

  const sections: ServiceSection[] = [
    {
      h2: 'Purpose-Built Redesigns for Contractors, Home Services, and Junk Removal',
      paragraphs: [
        'Many service businesses are trapped with an outdated website built years ago on bloated page builders, cluttered with broken plugins, stock photos, and confusing navigation. When potential customers visit on their smartphones, they struggle to locate phone numbers, wait endlessly for pages to load, and click away to a competitor.',
        'We engineer complete website redesigns specifically for trade contractors, residential home service providers, and junk removal operators across the United States. We replace fragile legacy platforms with modern, ultra-fast custom code that presents your business with authority, clarifies your service areas, and guides property owners straight into requesting an estimate or booking a dispatch.',
      ],
      bullets: [
        'Tailored layouts for general contractors, remodelers, roofers, plumbers, and haulers',
        'Mobile-first interface redesign prioritizing immediate tap-to-call and quote requests',
        'Modern brand presentation showcasing your real project photos and team capabilities',
        'Streamlined service menus eliminating customer confusion and decision fatigue',
      ],
    },
    {
      h2: 'Seamless SEO Migration Without Losing Your Existing Rankings',
      paragraphs: [
        'The greatest fear when redesigning an established trade website is forfeiting organic search positions and Google Business Profile authority built up over years of operation. Careless rebuilds that alter URL paths without careful planning can erase high-ranking pages overnight.',
        'Our migration process safeguards your established organic equity from day one. We audit your existing site architecture, preserve high-performing URL structures, configure comprehensive 301 redirect maps for every legacy page, and upgrade your on-page Schema.org structured data so search engines immediately recognize and reward the enhanced performance.',
      ],
      bullets: [
        'Comprehensive crawl and inventory of all existing indexed URLs and backlinks',
        'Strict 1-to-1 301 redirect mapping to prevent broken bookmarks and 404 crawl errors',
        'Preservation of core metadata, search intent keywords, and ranking service silos',
        'Upgraded JSON-LD LocalBusiness and Service schema markup across all pages',
      ],
    },
    {
      h2: 'Speed Optimization and Perfect Core Web Vitals',
      paragraphs: [
        'Outdated WordPress themes, unoptimized plugins, and heavy video backgrounds drag load times down to five, eight, or even ten seconds on cellular connections. Mobile homeowners looking for urgent emergency repairs or quick hauling quotes will not wait.',
        'We rebuild your website using lightweight, static-optimized code free from bulky CMS dependencies and fragile third-party plugins. By delivering modern image formats and streamlined CSS, every redesigned page is engineered for fast load times and strong Google Core Web Vitals.',
      ],
      bullets: [
        'Fast first contentful paint on mobile 4G and 5G cellular networks',
        'Elimination of fragile third-party plugins, heavy databases, and bloated page builders',
        'Next-generation WebP and AVIF image compression with responsive srcset delivery',
        'Stable, smooth layout rendering on mobile touchscreens',
      ],
    },
    {
      h2: 'Conversion-Rate Optimization and Mobile Intake Funnels',
      paragraphs: [
        'A website redesign should do far more than look clean—it must systematically convert casual website traffic into booked bids and scheduled appointments. We analyze customer behavior patterns to position high-intent conversion triggers exactly where mobile prospects expect them.',
        'Every redesigned site features persistent tap-to-call bars, frictionless multi-step estimate request forms, transparent scope explanations, and interactive territory maps. We remove every point of friction between a homeowner discovering your business and requesting an estimate.',
      ],
      bullets: [
        'Persistent sticky mobile contact headers with one-touch phone dispatch dialing',
        'Simple, multi-field estimate request forms that gather project details without overwhelm',
        'Prominent placement of licensed, insured, and verified trade credential badges',
        'Strategic customer testimonial and before-and-after project showcase integration',
      ],
    },
    {
      h2: 'Managed Hosting, Ongoing Maintenance, and Clear Client Rights',
      paragraphs: [
        'Many contractors get stuck managing fragile plugins, expired SSL certificates, and outdated copy on their own after an agency finishes a build. Our managed website subscription keeps hosting, security, updates, and monthly edits handled for you under one straightforward monthly rate.',
        'You always retain full rights to your registered domain name, supplied business content, job-site photos, and incoming customer leads. Website code, design templates, and proprietary components stay managed by Aurevane Digital while your subscription is active so we can handle hosting, backups, and monthly updates cleanly.',
      ],
      bullets: [
        'Full rights to your domain, business content, photos, and customer leads',
        'Fast, reliable global edge hosting with managed SSL certificates included',
        'Clean static frontend architecture that avoids unnecessary database or plugin overhead',
        'Ongoing maintenance, security, and monthly small website edits included in every plan',
      ],
    },
  ];

  const faqs = [
    {
      q: 'Will redesigning our service website cause us to lose our Google rankings?',
      a: 'We take concrete steps to protect your search equity. We inventory every existing indexed page, preserve high-ranking URL paths, configure comprehensive 301 redirects, and maintain on-page keyword relevance alongside improved mobile speed and structured schema.',
    },
    {
      q: 'How much does a managed website redesign cost?',
      a: `Our managed website subscriptions start at ${essentialRate} for Essential (up to 5 pages, website copywriting, hosting and SSL, basic on-page SEO, and 5 small monthly edits) and ${growthRate} for Growth (up to 10 pages, full conversion copywriting, Google Business Profile optimisation, ongoing monthly local SEO work, dedicated service-area pages, and 10 small monthly edits). Both include a 3-month minimum with the first month split 50% to start and 50% before launch. Larger rebuilds are scoped under a Custom quote.`,
    },
    {
      q: 'How does the website redesign process work?',
      a: 'We start by auditing your existing site URLs, content, and service territories, then design your new homepage concept before building out pages, 301 redirects, and quote forms. Timelines depend on plan scope and asset readiness, and we handle the migration smoothly to minimize disruption.',
    },
    {
      q: 'What rights do we keep over our domain, content, and leads after the redesign?',
      a: 'You always retain full rights to your registered domain name, business content, photos, and every customer lead. Website code, design templates, and proprietary components stay managed by Aurevane Digital while your subscription is active.',
    },
    {
      q: 'What do we need to provide before you begin our redesign?',
      a: 'We only need your current website address, your logo, high-resolution photos of recent jobs or equipment, and a list of your primary service offerings and service areas. If you lack photos or need help with copy, our subscription plans include copywriting support.',
    },
  ];

  const relatedLinks = [
    { label: 'Contractor Website Design', to: '/contractor-website-design' },
    { label: 'Home Services Website Design', to: '/home-services-website-design' },
    { label: 'Junk Removal Website Design', to: '/junk-removal-website-design' },
    { label: 'Junk Removal SEO', to: '/junk-removal-seo' },
    { label: 'Website Packages & Pricing', to: '/packages' },
  ];

  return (
    <ServicePageTemplate
      path="/website-redesign"
      name="Website Redesign"
      h1="Website Redesign for Service Businesses"
      intro="Outdated templates and slow plugin stacks quietly push urgent mobile homeowners straight toward local competitors. We rebuild contractor, home-service, and hauling websites from clean custom code—mapping 301 redirects and preserving hard-earned rankings while transforming mobile speed and quote conversion."
      sections={sections}
      faqs={faqs}
      serviceType={[
        'Website Redesign',
        'Contractor Website Redesign',
        'Home Services Website Rebuild',
        'SEO Migration & Preservation',
        'Speed & Core Web Vitals Optimization',
        'Conversion Rate Optimization',
      ]}
      relatedLinks={relatedLinks}
      relatedGuide={{
        label: 'How Much Does a Contractor Website Cost? (2026)',
        to: '/blog/how-much-does-a-contractor-website-cost',
      }}
      relatedGuides={[
        {
          label: 'Local SEO for Junk Removal Companies: 2026 Guide',
          to: '/blog/local-seo-for-junk-removal-companies',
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
