import React from 'react';
import { ServicePageTemplate, ServiceSection } from '../components/ServicePageTemplate';
import { JUNK_REMOVAL_SEO_FAQS } from '../data/junkRemovalFaqs';

export const JunkRemovalSeoPage: React.FC = () => {

  const sections: ServiceSection[] = [
    {
      h2: 'Google Business Profile Setup for Junk Removal Companies',
      paragraphs: [
        'Effective junk removal SEO starts with your Google Business Profile as a primary source of local map calls. When a homeowner needs an old couch, garage pile, or hot tub hauled away quickly, they check Google Maps and call a nearby company with complete details and recent customer reviews.',
        'We configure your profile with accurate primary and secondary categories, fleet and cleanout photos, verified service-area boundaries, and granular service menus. By aligning your Google Business Profile setup with structured website schema, we help improve local rankings so nearby customers find and book your crew directly.',
      ],
      bullets: [
        'Strategic primary and secondary category calibration',
        'Custom service catalog listing specific high-margin pickup items',
        'Territory perimeter definition reflecting actual truck dispatch zones',
        'Direct synchronization between profile details and website schema markup',
      ],
    },
    {
      h2: 'Service Pages & Suburb Hubs That Expand Local Reach',
      paragraphs: [
        'Operating from a commercial yard or home dispatch office should not restrict visibility to one zip code. Dedicated service pages for garage cleanouts, estate clearings, construction debris, and heavy-item removal help search engines match specific customer needs to the exact jobs your crew wants.',
        'Alongside core service pages, we build scalable county and suburb landing pages featuring localized disposal details and clear service-area boundaries without duplicating thin boilerplate. Want to audit how these pieces fit together step by step? Read our [local SEO guide for junk removal companies](/blog/local-seo-for-junk-removal-companies).',
      ],
      bullets: [
        'Dedicated service pages for high-margin hauling categories',
        'Unique localized copy covering local disposal and recycling rules',
        'Localized customer review showcases and territory dispatch phone triggers',
        'Embedded service area maps clarifying exact zip code perimeters',
      ],
    },
    {
      h2: 'Systematic Review Acquisition Strategy at Job Completion',
      paragraphs: [
        'Customer reviews are both a key local ranking signal and a practical trust check for homeowners inviting a crew onto their property. A hauling operator with steady, detailed feedback consistently earns more direct bookings than competitors with outdated or sparse profiles.',
        'We help integrate simple post-job review request habits—such as direct SMS and email Google review links sent after job completion—so your company steadily builds credible social proof and stronger local relevance.',
      ],
      bullets: [
        'Post-job review request workflows designed for field crews',
        'Direct one-tap Google review links that reduce customer friction',
        'Structured business data matching visible company reputation',
        'Ethical review collection guidelines complying with FTC and Google policies',
      ],
    },
    {
      h2: 'Technical Speed & Conversion SEO for Junk Removal Companies',
      paragraphs: [
        'Local search visibility for hauling teams only turns into booked pickups if clicking a listing leads to a fast, clear mobile website. When homeowners face slow pages or hard-to-find phone buttons, calls go to the next operator on the list.',
        'Every site we build runs on lean custom code for fast mobile loading on cellular networks, paired with Google Analytics 4 conversion tracking for phone clicks and quote submissions.',
      ],
      bullets: [
        'Lightweight semantic code built for fast loading on mobile networks',
        'Call click and quote event tracking across core landing pages',
        'Google Analytics 4 conversion event logging for quote submissions and calls',
        'High-contrast mobile tap-to-call bars that reduce booking hesitation',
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
