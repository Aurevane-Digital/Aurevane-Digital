import React from 'react';
import { NicheLandingTemplate } from '../components/NicheLandingTemplate';
import { getFrameUrl } from '../utils/frames';

export const ElectricalPage: React.FC = () => {
  return (
    <NicheLandingTemplate
      path="/electrical-contractor-website-design"
      tradeName="Electrical Contractors"
      serviceName="Electrical Contractor Website Design"
      serviceType="Electrical Contractor Website Design"
      eyebrow="Licensed Master Electricians"
      h1="Electrical Contractor Website Design That Brings In Service Calls"
      intro="High-trust electrical contractor website design built for licensed residential electricians and commercial MEP teams across the United States. Combine prominent state licensing and insurance badges, 24/7 emergency call triggers, and structured panel-upgrade or commercial RFP forms—managed plans from $297/month."
      ctaText="Get a Free Electrician Website Mockup"
      problemsHeading="Problems Your Electrical Contractor Website Must Solve"
      problemsIntro="Electrical failures trigger immediate safety stress. Homeowners checking flickering panels and commercial facility managers vetting switchgear bids refuse to gamble on unverified sites."
      problems={[
        {
          title: 'Hidden Master License & Insurance Proof',
          description:
            'Safety-conscious buyers leave immediately if state electrical contractor numbers, bonding limits, and liability coverage are buried in fine print.',
        },
        {
          title: 'Emergency Tripped Breakers Mixed With Rewires',
          description:
            'Panicked callers with partial power outages need instant one-tap dispatch numbers, while Level 2 EV charger and 200-amp panel shoppers want scoped estimates.',
        },
        {
          title: 'No Commercial Print or Switchgear RFP Channel',
          description:
            'General contractors and warehouse managers need dedicated commercial intake supporting 3-phase specs, tenant build-out drawings, and OSHA EMR metrics.',
        },
        {
          title: 'Slow Pages Inside Basements and Utility Rooms',
          description:
            'Homeowners standing beside tripped breaker boxes on weak indoor signal abandon heavy template sites that take over three seconds to render.',
        },
      ]}
      includesHeading="What Every Electrical Website Build Includes"
      includesIntro="Engineered around safety trust, emergency dispatch speed, and clear residential vs. commercial lead routing."
      includes={[
        {
          title: 'Focused Electrical Service Pages',
          description:
            'Individual pages for 200-amp panel upgrades, EV chargers, standby generators, whole-home rewiring, recessed lighting, and commercial troubleshooting.',
        },
        {
          title: 'Metro & County Service-Area Hubs',
          description:
            'Dedicated neighborhood and municipal sections clarifying local NEC permit compliance and dispatch coverage boundaries.',
        },
        {
          title: 'Clean Panel & Fixture Gallery',
          description:
            'Before-and-after mechanical galleries showcasing tidy breaker labeling, straight conduit runs, EV wall boxes, and exterior lighting.',
        },
        {
          title: '24/7 Emergency Tap-to-Call Bar',
          description:
            'Persistent high-contrast calling triggers putting live dispatch and on-call trouble trucks one tap away on every screen.',
        },
        {
          title: 'Residential & Commercial Quote Form',
          description:
            'Structured intake capturing panel photos, charger model specs, project urgency, and commercial electrical blueprint uploads.',
        },
        {
          title: 'Google Business Profile Integration',
          description:
            'Complete LocalBusiness schema, state license metadata, and verified homeowner reviews reinforcing your Google Maps ranking.',
        },
        {
          title: 'Cellular-Fast Core Web Vitals',
          description:
            'Lean custom code free of slow builder scripts, loading rapidly in utility rooms, garages, and commercial jobsites.',
        },
        {
          title: 'Mobile-First Licensed Trust Design',
          description:
            'Clear state license badge placement, master electrician highlights, and upfront service expectations formatted cleanly on phones.',
        },
      ]}
      conceptRef={{
        title: 'Action Electrical',
        subtitle: 'Commercial Electrical & Mechanical Contracting',
        description:
          'Showcased on our /our-work page, the Action Electrical concept illustrates high-contrast emergency MEP dispatch routing, OSHA EMR safety scoreboards, and commercial switchgear RFP access.',
        image: getFrameUrl(218),
        imageAlt: 'Action Electrical electrician and electrical contractor website design concept preview',
      }}
      howItWorksHeading="From Free Electrician Mockup to Launch"
      howItWorksSteps={[
        {
          step: '01',
          title: 'Free Mockup',
          description:
            'Send your state license details, residential and commercial services, and coverage cities. We design a custom homepage mockup upfront so you can review the direction first.',
        },
        {
          step: '02',
          title: 'Custom Build',
          description:
            'We code your emergency call bars, dedicated electrical service pages, license badges, panel galleries, copywriting, and estimate forms cleanly.',
        },
        {
          step: '03',
          title: 'Managed Launch & Updates',
          description:
            'Your electrical contractor website launches on managed hosting with SSL, security maintenance, monthly reporting, and ongoing small website edits included.',
        },
      ]}
      pricingSummary="Essential electrical contractor websites are $297/month (up to 5 pages, website copywriting, hosting/SSL, basic on-page SEO, and 5 small monthly edits) and Growth is $497/month (up to 10 pages, Google Business Profile optimisation, ongoing monthly local SEO work, dedicated service-area pages, and 10 small monthly edits). Both carry a 3-month minimum with the first month split 50% to start and 50% before launch."
      faqs={[
        {
          q: 'Can our state electrical license numbers and insurance appear right at the top?',
          a: 'Yes. We display your state master or contractor license numbers, bonding, and liability insurance badges prominently in the hero and near every booking button.',
        },
        {
          q: 'Should we separate emergency service calls from commercial electrical bids?',
          a: 'Yes. Dual-path routing gives urgent residential callers instant tap-to-call access while guiding general contractors to a commercial RFP form supporting plan uploads.',
        },
        {
          q: 'How much does an electrical contractor website subscription cost?',
          a: 'Essential is $297/month (up to 5 pages, website copywriting, hosting/SSL, basic on-page SEO, and 5 small monthly edits) and Growth is $497/month (up to 10 pages, Google Business Profile optimisation, ongoing monthly local SEO work, and 10 small monthly edits), both with a 3-month minimum and 50% to start / 50% before launch first-month split. Multi-location or CRM integrations use a Custom quote.',
        },
        {
          q: 'Can homeowners upload a photo of their breaker panel when requesting a quote?',
          a: 'Yes. We can add smartphone photo upload fields to your quote form so customers can send breaker box or EV-location pictures upfront.',
        },
      ]}
      relatedIndustries={[
        {
          label: 'Roofing Website Design',
          to: '/roofing-website-design',
          note: 'Urgent home calls',
        },
        {
          label: 'Septic Contractor Website Design',
          to: '/septic-contractor-website-design',
          note: '24/7 dispatch design',
        },
      ]}
      relatedGuides={[
        {
          label: 'Emergency vs. Planned Job Website Design',
          to: '/blog/emergency-vs-planned-job-website-design-for-contractors',
        },
        {
          label: 'How Much Does a Contractor Website Cost? (2026)',
          to: '/blog/how-much-does-a-contractor-website-cost',
        },
      ]}
    />
  );
};
