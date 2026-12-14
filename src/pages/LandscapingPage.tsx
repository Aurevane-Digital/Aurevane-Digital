import React from 'react';
import { ServicePageTemplate, ServiceSection } from '../components/ServicePageTemplate';
import { SUBSCRIPTION_PLANS } from '../data/packages';

export const LandscapingPage: React.FC = () => {
  const essentialPlan = SUBSCRIPTION_PLANS.find((p) => p.id === 'essential') || SUBSCRIPTION_PLANS[0];
  const growthPlan = SUBSCRIPTION_PLANS.find((p) => p.id === 'growth') || SUBSCRIPTION_PLANS[1];
  const essentialRate = `${essentialPlan.priceLabel}${essentialPlan.period}`;
  const growthRate = `${growthPlan.priceLabel}${growthPlan.period}`;

  const sections: ServiceSection[] = [
    {
      h2: 'Mobile-First Website Architecture for Landscaping and Hardscape Firms',
      paragraphs: [
        'Whether a homeowner is standing in a waterlogged yard looking for French drain installation or browsing patio inspiration on the couch, over half of local landscaping searches happen on mobile screens. Generic lawn templates cram tiny text over stock grass photos and make it frustrating to find real design-build work.',
        'At Aurevane Digital, we build mobile-first landscaping websites with editorial restraint, fast image optimization, and crisp typography—positioning full-service design-build teams, hardscapers, and commercial grounds contractors to command higher-margin installations.',
      ],
      bullets: [
        'Mobile-optimized navigation separating design-build hardscaping from recurring grounds maintenance',
        'Clean service hierarchy covering paver patios, retaining walls, drainage, irrigation, and plantings',
        'Fast loading speeds even on cellular connections with high-resolution portfolio photography',
        'Visible license, insurance, and bonding trust slots built right into decision areas',
      ],
    },
    {
      h2: 'Emergency Drainage Calls and Planned Outdoor Living Quote Funnels',
      paragraphs: [
        'Landscaping and tree-adjacent exterior crews regularly field urgent calls—fallen limbs across driveways, washed-out retaining walls, broken irrigation mainlines, or sudden yard flooding—right alongside high-ticket multi-week patio, outdoor kitchen, and grading projects.',
        'Our websites establish clear dual paths for both visitor types. Emergency property issues see an unmistakable tap-to-call trigger immediately at the top of the screen, while planned hardscape and landscape architecture prospects complete a structured quote-request form specifying project scope, timeline, rough budget range, and yard photos.',
      ],
      bullets: [
        'Immediate tap-to-call action bar for storm cleanup, emergency drainage repairs, and irrigation leaks',
        'Multi-step quote-request path for paver patios, retaining walls, sod, lighting, and full yard rebuilds',
        'Smartphone yard-photo and site-plan attachment capability for faster pre-qualification',
        'Separate HOA, commercial property maintenance, and multi-site grounds RFP request forms',
      ],
    },
    {
      h2: 'Before-and-After Landscape Transformations That Justify Premium Pricing',
      paragraphs: [
        'High-ticket outdoor living installations sell on visual proof. Homeowners investing in segmental retaining walls, natural stone walkways, drainage regrading, or outdoor kitchens want to see muddy slopes transformed into finished architectural outdoor spaces.',
        'We design dedicated before-and-after project galleries organized by project discipline—displaying excavation and base compaction alongside finished hardscape lighting, paver borders, and native plantings so clients immediately see the caliber of your crews.',
      ],
      bullets: [
        'Interactive before-and-after galleries contrasting raw or eroded yards with finished hardscapes',
        'Project breakdowns detailing paver systems, wall block materials, drainage specs, and lighting',
        'Clean separation between residential backyard transformations and commercial streetscapes',
        'Integrated consultation links positioned beside completed outdoor living showcases',
      ],
    },
    {
      h2: 'Local SEO Structure Built to Capture High-Value Neighborhood Searches',
      paragraphs: [
        'Competing on generic terms like "lawn care near me" often attracts low-margin mowing shoppers while burying your profitable hardscaping and drainage services. Intentional local SEO architecture positions your company for high-margin searches across target affluent suburbs.',
        'We structure dedicated service silos for hardscaping, drainage, irrigation, and landscape design paired with regional town and county service-area pages, Schema.org Service and LocalBusiness structured data, and verified Google review proof.',
      ],
      bullets: [
        'Service silos targeting hardscape construction, grading/drainage, irrigation, and design-build',
        'Neighborhood and suburban county hubs calibrated around high-value residential territories',
        'Schema.org Service and LocalBusiness JSON-LD metadata integrated per page',
        'Direct alignment with Google Business Profile categories and local review streams',
      ],
    },
  ];

  const faqs = [
    {
      q: 'How can a landscaping website attract more hardscaping and design-build leads instead of only small mowing inquiries?',
      a: 'We separate high-margin design-build, paver patio, retaining wall, and drainage services into dedicated sections and use a structured quote-request funnel that asks for project type, property goals, and timeline—filtering low-budget inquiries while showcasing before-and-after transformations.',
    },
    {
      q: 'Does a landscaping website need both tap-to-call and quote forms?',
      a: 'Yes. Tap-to-call triggers serve property owners dealing with urgent irrigation breaks, storm debris, or flooded yards, while structured quote forms capture planned patio, grading, and commercial maintenance inquiries comfortably after hours.',
    },
    {
      q: 'How much does custom landscaping website design cost?',
      a: `We offer managed website subscriptions starting with Essential at ${essentialRate} (up to 5 pages, website copywriting, hosting and SSL, basic on-page SEO, and 5 small monthly edits) and Growth at ${growthRate} (up to 10 pages, full conversion copywriting, Google Business Profile optimisation, ongoing monthly local SEO work, dedicated service-area pages, and 10 small monthly edits). Both carry a 3-month minimum with the first month split 50% to start and 50% before launch.`,
    },
    {
      q: 'What rights do we keep over our landscaping domain, photos, and leads?',
      a: 'You retain full rights to your registered domain name, business content, project photography, and incoming customer leads. Website code, design templates, and proprietary components stay managed by Aurevane Digital while your subscription is active.',
    },
  ];

  const relatedLinks = [
    { label: 'Fence Company Website Design', to: '/fence-company-website-design' },
    { label: 'Excavation Company Website Design', to: '/excavation-company-website-design' },
    { label: 'Home Services Website Design', to: '/home-services-website-design' },
    { label: 'Transparent Packages & Pricing', to: '/packages' },
    { label: 'Our Work', to: '/our-work' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <ServicePageTemplate
      path="/landscaping-website-design"
      name="Landscaping Website Design"
      h1="Landscaping Website Design Built for Design-Build and Hardscape Leads"
      intro="Mobile-first websites for landscaping, hardscaping, and drainage contractors across the United States—combining urgent tap-to-call dispatch, planned project quote funnels, before-and-after yard galleries, and local SEO structure."
      sections={sections}
      faqs={faqs}
      serviceType={[
        'Landscaping Website Design',
        'Hardscape & Outdoor Living Web Design',
        'Landscape Contractor Quote Funnels',
        'Local SEO for Landscaping Companies',
      ]}
      relatedLinks={relatedLinks}
      relatedGuide={{
        label: 'Why Contractors Need a Project Gallery',
        to: '/blog/why-contractors-need-a-project-gallery',
      }}
      relatedGuides={[
        {
          label: 'Emergency vs. Planned Job Website Design',
          to: '/blog/emergency-vs-planned-job-website-design-for-contractors',
        },
      ]}
    />
  );
};
