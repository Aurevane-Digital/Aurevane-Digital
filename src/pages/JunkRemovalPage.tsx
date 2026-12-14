import React from 'react';
import { Link } from 'react-router-dom';
import { NicheLandingTemplate } from '../components/NicheLandingTemplate';
import { SUBSCRIPTION_PLANS, SUBSCRIPTION_SUMMARY } from '../data/packages';
import { JUNK_REMOVAL_FAQS } from '../data/junkRemovalFaqs';
import { getFrameUrl } from '../utils/frames';

export const JunkRemovalPage: React.FC = () => {
  const essentialPlan = SUBSCRIPTION_PLANS.find((p) => p.id === 'essential') || SUBSCRIPTION_PLANS[0];
  const growthPlan = SUBSCRIPTION_PLANS.find((p) => p.id === 'growth') || SUBSCRIPTION_PLANS[1];
  return (
    <NicheLandingTemplate
      path="/junk-removal-website-design"
      tradeName="Junk Removal"
      serviceName="Website Design for Junk Removal Companies"
      serviceType="Website Design for Junk Removal Companies"
      eyebrow="Hauling & Cleanouts"
      h1="Website Design for Junk Removal Companies That Books More Pickups"
      intro={`Custom web design and website design for junk removal companies across the United States. Pair smartphone photo quote forms, visual truck-load pricing, and instant tap-to-call dispatch to turn visitors into quote requests—managed plans from ${essentialPlan.priceLabel}${essentialPlan.period}.`}
      ctaText="Get a Free Junk Removal Mockup"
      problemsHeading="Problems Junk Removal Web Design Must Solve"
      problemsIntro="When homeowners clear out a garage or property managers face a 48-hour move-out deadline, slow websites and vague pricing force them straight to franchise call centers."
      problems={[
        {
          title: 'Endless Phone Tag Over Pile Sizes',
          description:
            'Dispatchers waste hours guessing volume from vague descriptions when customers cannot snap and send photos straight from their phone camera.',
        },
        {
          title: 'Sticker-Shock Anxiety Before Booking',
          description:
            'Without clear 1/4, 1/2, 3/4, and full-truck visual load guides, price-conscious homeowners hesitate to schedule pickup windows.',
        },
        {
          title: 'Losing Same-Day Urgent Cleanouts',
          description:
            'Eviction turnovers, estate cleanouts, and HOA deadlines go to whichever hauler displays operating hours and one-tap mobile calling clearly.',
        },
        {
          title: 'Blending In With Pickup-Truck Operators',
          description:
            'Outdated DIY themes make established dump-truck fleets look amateurish compared to branded national junk removal franchises.',
        },
      ]}
      includesHeading="What Junk Removal Website Design Includes"
      includesIntro="Engineered around truck density, fast photo quotes, and effortless mobile dispatch booking."
      includes={[
        {
          title: 'High-Margin Service Pages',
          description:
            'Dedicated sections for furniture removal, appliance recycling, garage and estate cleanouts, hot tub tear-outs, and construction debris.',
        },
        {
          title: 'Local Service-Area Section',
          description:
            'Clear county and suburban dispatch perimeter pages helping your trucks win lucrative cleanouts across affluent zip codes.',
        },
        {
          title: 'Before-and-After Haul Gallery',
          description:
            'Visual cleanout transformations showing cluttered garages, basements, and yards swept spotless alongside your branded trucks.',
        },
        {
          title: 'Sticky Tap-to-Call Dispatch',
          description:
            'Always-visible mobile calling and text-to-book triggers converting urgent same-day visitors into booked stops immediately.',
        },
        {
          title: 'Instant Photo Quote Form',
          description:
            'Mobile-friendly estimate intake with multi-angle smartphone photo uploads, stairs/heavy-item flags, and arrival-window requests.',
        },
        {
          title: 'Google Business Profile Sync',
          description:
            'LocalBusiness structured schema and verified five-star review blocks reinforcing your local Google Maps pack authority.',
        },
        {
          title: 'Cellular-Fast Page Speed',
          description:
            'Lean static code free of slow WordPress plugins, loading rapidly on 4G and 5G phones inside basements or driveways.',
        },
        {
          title: 'Mobile-First Booking Flow',
          description:
            'Thumb-calibrated buttons and readable truck-volume guides built for homeowners booking hauling pickups straight from their phone.',
        },
      ]}
      directAnswerSection={{
        eyebrow: 'Conversion Essentials',
        heading: 'What Makes a Good Junk Removal Website',
        body: (
          <>
            A good junk removal website loads quickly on cellular connections, explains what you haul and where you work within seconds, and gives visitors an effortless path to call dispatch or request a quote. Most homeowners search from a driveway or garage with clutter in front of them, so high-contrast tap-to-call buttons, clear truck-load pricing context, real job photos, and a simple mobile photo quote form turn visitors into booked pickups. To pair that site structure with Google Business Profile setup, service-area pages, and reviews, read our guide on{' '}
            <Link
              to="/blog/local-seo-for-junk-removal-companies"
              className="font-medium text-[#9E5249] hover:text-[#141210] underline underline-offset-4 transition-colors"
            >
              SEO for junk removal companies
            </Link>
            .
          </>
        ),
      }}
      pagesNeededSection={{
        eyebrow: 'Recommended Site Map',
        heading: 'Pages a Junk Removal Website Needs',
        intro:
          'Separating high-intent hauling jobs into clear, scannable pages helps customers confirm what you pick up and improves local search relevance.',
        items: [
          {
            name: 'Residential junk removal',
            purpose:
              'Covers everyday household clutter, garage clear-outs, basement hauls, and attic cleanups for homeowners.',
          },
          {
            name: 'Furniture removal',
            purpose:
              'Details careful heavy lifting for sofas, mattresses, dressers, and bulky home items.',
          },
          {
            name: 'Appliance removal',
            purpose:
              'Explains pickup and compliant disposal or recycling for refrigerators, washers, dryers, and older appliances.',
          },
          {
            name: 'Estate cleanouts',
            purpose:
              'Speaks to families, attorneys, and realtors needing thorough, respectful full-property clearing on schedule.',
          },
          {
            name: 'Construction debris removal',
            purpose:
              'Targets contractors and remodelers needing job-site lumber, drywall, tile, and renovation waste cleared fast.',
          },
          {
            name: 'Yard waste removal',
            purpose:
              'Covers storm branches, brush piles, bagged leaves, fencing scraps, and outdoor shed debris.',
          },
          {
            name: 'Commercial junk removal',
            purpose:
              'Reaches property managers, offices, retail spaces, and warehouses needing cleanouts or recurring pickups.',
          },
          {
            name: 'Pricing',
            purpose:
              'Explains volume-based truck-load tiers and minimum pickup rates so callers know what to expect before booking.',
          },
          {
            name: 'Service area',
            purpose:
              'Confirms the specific cities and counties your trucks cover so local searchers know you operate nearby.',
          },
        ],
      }}
      trustSignalsSection={{
        eyebrow: 'Credibility & Proof',
        heading: 'Trust Signals That Get the Call',
        items: [
          {
            title: 'Licensing & Insurance',
            detail:
              'Show commercial liability coverage and business credentials clearly, noting that hauling licensing requirements vary by state.',
          },
          {
            title: 'Recent Reviews',
            detail:
              'Feature fresh, unedited customer reviews near quote buttons so homeowners trust your crew around their property.',
          },
          {
            title: 'Transparent Pricing',
            detail:
              'Present minimum pickup rates and fractional truck-load guides upfront so visitors call with realistic expectations.',
          },
          {
            title: 'Same-Day Availability',
            detail:
              'Highlight operating hours and same-day or next-day pickup windows for urgent cleanout deadlines.',
          },
          {
            title: 'Recycling & Donation',
            detail:
              'Explain how your team sorts reusable furniture for local charities and takes metal or electronics to recycling facilities.',
          },
        ],
      }}
      builtForPhonesSection={{
        eyebrow: 'Mobile Experience',
        heading: 'Built for Phones',
        intro:
          'Most hauling searches start on a smartphone standing beside a pile of unwanted items, so the mobile layout does the heavy lifting.',
        items: [
          {
            title: 'Click-to-Call on Every Page',
            detail:
              'A prominent tap-to-call button stays reachable across headers and sections so urgent callers dial dispatch in one tap.',
          },
          {
            title: 'Fast Loading',
            detail:
              'Lean custom code without heavy visual builders opens quickly on 4G and 5G cellular connections.',
          },
          {
            title: 'Photo-Based Quote Form',
            detail:
              'Homeowners upload pile photos straight from their phone camera alongside access notes for faster volume quotes.',
          },
        ],
      }}
      conceptRef={{
        title: 'Junk Bolt',
        subtitle: 'Fleet Dispatch & Volume Estimator',
        description:
          'Featured in our portfolio showcase, Junk Bolt is an Aurevane Digital concept build for a junk removal and hauling crew. It replaces chaotic phone bidding with a clear, conversion-focused self-service estimate and dispatch workflow.',
        challenge:
          'Hauling services often experience price shopping and lengthy customer calls while trying to estimate debris volumes before sending out a truck.',
        solution:
          'Built with clear pricing, one-tap mobile calling, an interactive visual truck-bed volume calculator (1/4 bed, 1/2 bed, full bed), and real-time territory route verification.',
        deliverables: [
          'Interactive 3D/Cubic Truck Volume Calculator',
          'Real-Time Territory Route Verification',
          'Eco-Diversion Certificate Generation',
          'Streamlined Crew Routing & SMS Confirmation',
        ],
        image: getFrameUrl(1),
        imageAlt: 'Junk Bolt junk removal website design concept preview with truck volume estimator',
      }}
      howItWorksHeading="How We Launch Your Hauling Website"
      howItWorksSteps={[
        {
          step: '01',
          title: 'Free Mockup',
          description:
            'Share your hauling fleet details, service cities, and pricing model. We design a custom homepage mockup upfront so you can review the direction first.',
        },
        {
          step: '02',
          title: 'Custom Build',
          description:
            'We build your photo-quote forms, truck-load volume sections, residential and commercial service pages, copywriting, and clean local SEO structure.',
        },
        {
          step: '03',
          title: 'Managed Launch & Updates',
          description:
            'Your site launches on managed hosting with SSL, security maintenance, monthly performance reporting, and ongoing small website edits included.',
        },
      ]}
      pricingSummary={`${SUBSCRIPTION_SUMMARY} Growth (${growthPlan.priceLabel}${growthPlan.period}) adds Google Business Profile optimisation, ongoing monthly local SEO work, dedicated service-area pages, and 10 small monthly edits. Multi-location fleets can request a Custom quote.`}
      showPackagePricingCards
      visibleFaqs
      faqs={JUNK_REMOVAL_FAQS}
      relatedIndustries={[
        {
          label: 'SEO for Junk Removal Companies',
          to: '/junk-removal-seo',
          note: 'Map pack & local calls',
        },
        {
          label: 'Excavation Company Website Design',
          to: '/excavation-company-website-design',
          note: 'Debris & site prep',
        },
        {
          label: 'Land Clearing Website Design',
          to: '/land-clearing-website-design',
          note: 'Brush & haul-off',
        },
      ]}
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
        {
          label: 'Local SEO for Junk Removal Companies: Guide',
          to: '/blog/local-seo-for-junk-removal-companies',
        },
      ]}
    />
  );
};
