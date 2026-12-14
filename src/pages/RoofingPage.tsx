import React from 'react';
import { NicheLandingTemplate } from '../components/NicheLandingTemplate';
import { getFrameUrl } from '../utils/frames';

export const RoofingPage: React.FC = () => {
  return (
    <NicheLandingTemplate
      path="/roofing-website-design"
      tradeName="Roofing Contractors"
      serviceName="Roofing Website Design"
      serviceType="Roofing Website Design"
      eyebrow="Storm Season & Replacements"
      h1="Roofing Website Design Built for Storm Calls and Full Replacements"
      intro="High-converting roofing website design engineered for residential and commercial roofers across the United States. Combine storm-season inspection booking, clear insurance-claim restoration pages, before-and-after roof galleries, and urgent leak tap-to-call triggers—managed plans from $297/month."
      ctaText="Get a Free Roofing Website Mockup"
      problemsHeading="Problems Your Roofing Website Must Solve"
      problemsIntro="After hailstorms and high winds roll through a county, storm-chasing aggregators flood Google. Established local roofers win by proving neighborhood credibility and fast inspection scheduling."
      problems={[
        {
          title: 'Active Leaks & Storm Claims Mixed Into Generic Forms',
          description:
            'Water dripping through drywall demands a live emergency tarping hotline, whereas storm-damage inspections and architectural shingle upgrades need guided booking.',
        },
        {
          title: 'Confusing Homeowners on Insurance-Claim Steps',
          description:
            'Without clear storm-inspection documentation guides explaining adjuster meetings and scope supplements, wary homeowners delay calling.',
        },
        {
          title: 'Missing Material Proof & Yard-Cleanup Trust',
          description:
            'Five-figure reroof buyers inspect straight ridge lines, valley flashing metalwork, and magnetic nail-sweep promises before allowing ladders on their home.',
        },
        {
          title: 'Weak Suburban Visibility Outside Shop Zip Codes',
          description:
            'One-page roofing brochure sites rarely rank across adjacent storm corridors, affluent subdivisions, and commercial flat-roof districts.',
        },
      ]}
      includesHeading="What Every Roofing Website Build Includes"
      includesIntro="Engineered for storm season readiness, inspection booking, and high-ticket replacement authority."
      includes={[
        {
          title: 'System & Insurance-Claim Pages',
          description:
            'Focused pages for full roof replacement, emergency storm tarping, hail insurance claims, standing seam metal, and commercial TPO/EPDM systems.',
        },
        {
          title: 'Storm-Corridor Service-Area Hubs',
          description:
            'City and county service-area sections highlighting regional wind/hail code familiarity and active neighborhood roof counts.',
        },
        {
          title: 'Before-and-After Roof Gallery',
          description:
            'Material-sorted project showcases displaying torn-off decking repairs beside crisp architectural shingle and metal installations.',
        },
        {
          title: 'Urgent Leak Tap-to-Call Dispatch',
          description:
            'Sticky mobile phone triggers putting immediate storm-tarp and active-leak dispatch directly under homeowners’ thumbs.',
        },
        {
          title: 'Inspection Booking & Quote Form',
          description:
            'Two-step inspection request capturing roof age, shingle vs. metal preference, storm-date notes, and damage photo uploads.',
        },
        {
          title: 'Google Business Profile Sync',
          description:
            'LocalBusiness schema markup, state roofing license slots, and verified homeowner reviews supporting map-pack rankings.',
        },
        {
          title: 'Zero-Bloat Speed After Storms',
          description:
            'Lightweight static architecture delivering near-instant mobile rendering even when storm outages strain local cell towers.',
        },
        {
          title: 'Mobile-First Certification Display',
          description:
            'Prominent placement for manufacturer impact-rating certifications, liability coverage, and workmanship warranty assurances.',
        },
      ]}
      conceptRef={{
        title: 'Storm Shield',
        subtitle: 'Flagship Contractor & Insurance Restoration',
        description:
          'Featured directly on /our-work, the Storm Shield concept demonstrates architectural drone roof imagery, Class 4 impact-resistant shingle tiers, and a frictionless two-step inspection scheduler.',
        image: getFrameUrl(285),
        imageAlt: 'Storm Shield custom roofing website design concept preview with inspection booking',
      }}
      howItWorksHeading="From Free Roofing Mockup to Launch"
      howItWorksSteps={[
        {
          step: '01',
          title: 'Free Mockup',
          description:
            'Share your roofing specialties, manufacturer credentials, and service counties. We create a custom homepage mockup upfront so you can review it first.',
        },
        {
          step: '02',
          title: 'Custom Build',
          description:
            'We build your insurance-claim guides, inspection booking forms, material galleries, leak call bars, copywriting, and local SEO pages cleanly.',
        },
        {
          step: '03',
          title: 'Managed Launch & Updates',
          description:
            'Your roofing website launches on managed hosting with SSL, security maintenance, monthly reporting, and ongoing small website edits included.',
        },
      ]}
      pricingSummary="Essential roofing contractor websites are $297/month (up to 5 pages, website copywriting, hosting/SSL, basic on-page SEO, and 5 small monthly edits) and Growth is $497/month (up to 10 pages, Google Business Profile optimisation, ongoing monthly local SEO work, dedicated service-area pages, and 10 small monthly edits). Both carry a 3-month minimum with the first month split 50% to start and 50% before launch."
      faqs={[
        {
          q: 'How can a roofing website convert both emergency leaks and planned replacements?',
          a: 'We place immediate tap-to-call buttons above the fold on mobile for active leaks and blown-off shingles, while directing replacement and hail-claim buyers to a structured inspection form.',
        },
        {
          q: 'Do you include dedicated storm inspection and insurance-claim pages?',
          a: 'Yes. We organize clear step-by-step storm restoration sections explaining hail documentation, adjuster coordination, and code upgrades without pushy clichés.',
        },
        {
          q: 'How much does a custom roofing website subscription cost?',
          a: 'Essential is $297/month (up to 5 pages, website copywriting, hosting/SSL, basic on-page SEO, and 5 small monthly edits) and Growth is $497/month (up to 10 pages, Google Business Profile optimisation, ongoing monthly local SEO work, and 10 small monthly edits), both with a 3-month minimum and 50% to start / 50% before launch first-month split. Multi-location builds use a Custom quote.',
        },
        {
          q: 'What rights do we keep over our domain, roof gallery photos, and leads?',
          a: 'You retain full rights to your registered domain name, supplied business content, project photos, and every incoming inspection call or quote lead. Website code, design templates, and proprietary components stay managed by Aurevane Digital while your subscription is active.',
        },
      ]}
      relatedIndustries={[
        {
          label: 'Fence Company Website Design',
          to: '/fence-company-website-design',
          note: 'Exterior upgrades',
        },
        {
          label: 'Electrical Contractor Website Design',
          to: '/electrical-contractor-website-design',
          note: 'Storm & emergency calls',
        },
      ]}
      relatedGuides={[
        {
          label: 'Emergency vs. Planned Job Website Design',
          to: '/blog/emergency-vs-planned-job-website-design-for-contractors',
        },
        {
          label: 'Why Contractors Need a Project Gallery',
          to: '/blog/why-contractors-need-a-project-gallery',
        },
      ]}
    />
  );
};
