import React from 'react';
import { ServicePageTemplate, ServiceSection } from '../components/ServicePageTemplate';
import { SUBSCRIPTION_PLANS } from '../data/packages';

export const ContractorPage: React.FC = () => {
  const essentialPlan = SUBSCRIPTION_PLANS.find((p) => p.id === 'essential') || SUBSCRIPTION_PLANS[0];
  const growthPlan = SUBSCRIPTION_PLANS.find((p) => p.id === 'growth') || SUBSCRIPTION_PLANS[1];
  const essentialRate = `${essentialPlan.priceLabel}${essentialPlan.period}`;
  const growthRate = `${growthPlan.priceLabel}${growthPlan.period}`;

  const sections: ServiceSection[] = [
    {
      h2: 'Contractor Website Development Engineered for High-Ticket Bids',
      paragraphs: [
        'When prospective homeowners and commercial general contractors search for building partners, your website is frequently their first formal interaction with your company. A slow, generic site communicates hesitation and compromise before an estimate meeting even takes place. Custom contractor website development replaces that friction with an authoritative digital flagship that reflects the precision, safety standards, and structural rigor you demonstrate on real-world job sites.',
        'At Aurevane Digital, we approach website design for contractors as an architectural discipline rather than a commodity marketing template. Every layout is coded clean from the ground up, highlighting verified trade certifications, detailed project scope galleries, and structured bid intake channels that prompt serious property owners to take action.',
      ],
      bullets: [
        'Architectural typography and generous negative space',
        'Fast page loading speeds across mobile cellular networks',
        'Structured project galleries detailing material specifications',
        'Built-in scope qualification forms that weed out tire-kickers',
      ],
    },
    {
      h2: 'Tailored Platforms for Specialized Construction & Remodeling Trades',
      paragraphs: [
        'No two building trades operate under the same bid economics or client expectations. A custom home builder requires expansive architectural portfolios that justify eight-week consultation cycles, whereas an emergency roofing contractor needs immediate hail damage verification and rapid inspection scheduling. We tailor digital architectures directly to the operational demands of your specific sector.',
        'Whether your crews focus on general contracting, residential remodeling, siding installation, exterior painting, structural concrete, asphalt paving, ornamental fencing, custom deck building, excavation, site demolition, hardwood flooring, or high-end handyman services, we develop dedicated service silos that present your capabilities with uncompromising clarity.',
      ],
      bullets: [
        'General contractor and commercial builder platforms',
        'Roofing, siding, and storm restoration intake workflows',
        'Kitchen, bathroom, and complete residential remodeling hubs',
        'Concrete, paving, excavation, and structural earthworks portfolios',
        'Painting, fencing, deck builder, and custom flooring showcases',
      ],
    },
    {
      h2: 'Interactive Intake Funnels That Screen Unqualified Price Shoppers',
      paragraphs: [
        'Contractor owners waste dozens of unbilled hours every month fielding generic calls from tire-kickers seeking ballpark pricing over the phone. Effective contractor website design introduces intelligent qualification funnels that capture square footage, project timelines, photographic attachments, and budget expectations before your estimator ever steps foot on the property.',
        'By integrating structured 2-step quote estimators and consultation request funnels directly into your layout, your company establishes clear expectations from the initial touchpoint. Homeowners appreciate transparent scoping, and your project managers receive actionable lead dossiers ready for accurate takeoffs.',
      ],
      bullets: [
        'Multi-step scope estimators customized to your pricing model',
        'Direct project photo upload directly from homeowner smartphones',
        'Instant dispatch alerts sent to your email or connected field CRM',
        'Prominent click-to-call triggers for urgent commercial emergencies',
      ],
    },
    {
      h2: 'Search Engine Architecture Built for High-Intent Homeowners',
      paragraphs: [
        'High-ticket property owners rarely browse past the first page of search results when seeking reliable builders in their territory. We engineer national best-practice local SEO architecture into every build, implementing Schema.org structured data, fast-rendering responsive components, and scalable county-level geo-silos.',
        'This systematic setup ensures that whether a client searches for commercial excavation tenders or a premier kitchen remodeling specialist, your platform presents fast answers, verified review proof, and clear calls to action that consistently support bid requests.',
      ],
      bullets: [
        'Schema.org service and local business markup',
        'County and suburban service-area directory structures',
        'Google Business Profile optimisation and verified review highlights (Growth plan)',
        'Full rights to your registered domain, business content, photos, and customer leads',
      ],
    },
    {
      h2: 'Trade-Specific Website Pages for Specialized Contracting Sectors',
      paragraphs: [
        'While our general contractor frameworks provide a strong baseline, distinct construction disciplines demand dedicated layouts, workflow integrations, and credentialing signals. If your company focuses on heavy earthworks, commercial electrical, or whole-home remodeling, trade-specific architecture delivers far higher conversion rates than a one-size-fits-all approach.',
        'Explore our dedicated platforms tailored specifically for your primary scope of work: our General Contractor Website Design platform is engineered for commercial general contractors, home builders, and design-build remodelers managing multi-phase projects; our Excavation Website Design system features civil bid request forms, engineering print uploads, and heavy machinery capacity displays; and our Electrical Contractor Website Design solution provides emergency electrical dispatch workflows and high-voltage commercial panel quote funnels.',
      ],
      bullets: [
        'General Contractors: Portfolio showcases, architect tender channels, and milestone contract funnels',
        'Excavation Contractors: Civil site prep bid forms, plan uploads, and equipment tonnage highlights',
        'Electrical Contractors: Emergency dispatch bars, commercial MEP RFP tools, and licensing badges',
      ],
    },
  ];

  const faqs = [
    {
      q: 'How much does custom contractor website design cost?',
      a: `We offer managed website subscriptions starting with Essential at ${essentialRate} (up to 5 pages, website copywriting, hosting/SSL, basic on-page SEO, and 5 small monthly edits) and Growth at ${growthRate} (up to 10 pages, full conversion copywriting, Google Business Profile optimisation, ongoing monthly local SEO work, dedicated service-area pages, and 10 small monthly edits). Both carry a 3-month minimum with the first month split 50% to start and 50% before launch. Multi-location or CRM-integrated builds are scoped via Custom quote.`,
    },
    {
      q: 'How does the website build and onboarding process work?',
      a: 'We start by reviewing your trade specialties, service territories, and branding, then design and present your custom homepage concept before building out the rest of your pages, quote forms, and local SEO structure. Launch timing depends on plan scope and content readiness, and we handle ongoing hosting, security, and monthly updates once live.',
    },
    {
      q: 'Do you design websites for trade contractors outside of roofing and general building?',
      a: 'Yes. We construct bespoke platforms for contractors across the entire United States, including excavation, demolition, concrete paving, commercial painting, custom decks, siding, fencing, flooring, and whole-home remodeling specialists.',
    },
    {
      q: 'What rights do I have to my domain, content, and leads?',
      a: 'You keep full rights to your registered domain name, business content, job-site photos, and every customer lead. Website code, design templates, and proprietary components stay managed by Aurevane Digital while your subscription is active so we can handle hosting, security updates, and monthly edits for you.',
    },
    {
      q: 'Will our new website integrate with our existing contractor CRM or estimating software?',
      a: 'Yes. Standard email form routing is included on Essential and Growth, while custom CRM, dispatch, and lead-routing integrations are scoped under our Custom subscription plan.',
    },
    {
      q: 'Will our contractor website be cited in Google AI Overviews and ChatGPT search?',
      a: 'No agency can guarantee placement in generative AI overviews or specific search positions. What we do provide is clean semantic structure, verified trade licensing Schema.org markup, thorough technical FAQs, and high-performance code that make it effortless for search engines and AI models to parse and surface your contracting business accurately.',
    },
  ];

  const relatedLinks = [
    { label: 'General Contractor Website Design', to: '/general-contractor-website-design' },
    { label: 'Roofing Website Design', to: '/roofing-website-design' },
    { label: 'Plumbing & HVAC Website Design', to: '/plumbing-hvac-website-design' },
    { label: 'Fence Company Website Design', to: '/fence-company-website-design' },
    { label: 'Landscaping Website Design', to: '/landscaping-website-design' },
    { label: 'Excavation Company Website Design', to: '/excavation-company-website-design' },
    { label: 'Electrical Contractor Website Design', to: '/electrical-contractor-website-design' },
    { label: 'Home Services Website Design', to: '/home-services-website-design' },
    { label: 'Web Design for Junk Removal Companies', to: '/junk-removal-website-design' },
    { label: 'SEO for Junk Removal Companies', to: '/junk-removal-seo' },
    { label: 'Website Redesign', to: '/website-redesign' },
    { label: 'Transparent Packages & Pricing', to: '/packages' },
    { label: 'Our Work', to: '/our-work' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <ServicePageTemplate
      path="/contractor-website-design"
      name="Contractor Website Design"
      h1="Contractor Website Design Built to Win More Bids"
      intro="Aurevane Digital designs custom, high-converting websites for trade contractors across the United States. We build digital platforms engineered to showcase trade craftsmanship, eliminate phone bidding friction, and secure high-value commercial and residential bids."
      sections={sections}
      faqs={faqs}
      serviceType={[
        'Contractor Website Design',
        'General Contractor Websites',
        'Roofing Website Development',
        'Remodeling Contractor Web Design',
        'Excavation & Commercial Web Design',
      ]}
      relatedLinks={relatedLinks}
      relatedGuide={{
        label: 'How Much Does a Contractor Website Cost? (2026)',
        to: '/blog/how-much-does-a-contractor-website-cost',
      }}
      relatedGuides={[
        {
          label: 'Why Contractors Need a Project Gallery',
          to: '/blog/why-contractors-need-a-project-gallery',
        },
        {
          label: 'Best Website Design for Junk Removal Companies (2026)',
          to: '/blog/best-website-design-for-junk-removal-companies',
        },
      ]}
    />
  );
};
