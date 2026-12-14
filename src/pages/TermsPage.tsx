import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { getSeo } from '../data/seoRoutes';
import { buildWebPageSchema } from '../utils/schema';

export const TermsPage: React.FC = () => {
  const s = getSeo('/terms');
  const jsonLd = useMemo(
    () =>
      buildWebPageSchema({
        path: '/terms',
        name: s.title,
        description: s.description,
        pageType: 'WebPage',
        breadcrumbLabel: 'Terms of Engagement',
      }),
    [s.title, s.description]
  );

  return (
    <>
      <SEO
        title={s.title}
        description={s.description}
        canonicalPath="/terms"
        jsonLd={jsonLd}
      />

      {/* HERO MASTHEAD */}
      <section className="w-full pt-32 pb-16 px-6 md:px-12 lg:px-16 bg-[#F5EDE2] border-b border-[#D9D0C3]/60">
        <div className="max-w-7xl mx-auto">
          <div data-reveal="heading" className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#9E5249] font-bold">
                Terms &amp; Engagement
              </span>
              <div data-reveal="line" className="h-px w-10 bg-[#9E5249]/40" />
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#141210] font-normal leading-[1.1] mb-6">
              {s.h1}
            </h1>

            {/* Legal review recommended before major changes */}
            <p className="text-sm md:text-base text-[#59544E] font-light leading-relaxed">
              Last updated: 13 December 2026. These Terms govern the use of this website operated by Aurevane Digital and outline our standard managed website subscription framework.
            </p>
          </div>
        </div>
      </section>

      {/* TERMS SECTIONS */}
      <section className="w-full py-20 px-6 md:px-12 lg:px-16 bg-[#FAF6F0] border-b border-[#D9D0C3]/60">
        <div className="max-w-4xl mx-auto space-y-12 text-sm text-[#59544E] font-light leading-relaxed">
          <div className="space-y-3">
            <h2 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal">
              1. Business Identity
            </h2>
            <p>
              Operator: Aurevane Digital
            </p>
            <p>
              Business Operations: Aurevane Digital is an online-only business with no physical postal location and can be contacted by email at{' '}
              <a
                href="mailto:aurevanedigital@gmail.com"
                className="font-medium text-[#141210] underline underline-offset-4 hover:text-[#9E5249]"
              >
                aurevanedigital@gmail.com
              </a>
              .
            </p>
            <p>
              Contact Email:{' '}
              <a
                href="mailto:aurevanedigital@gmail.com"
                className="font-medium text-[#141210] underline underline-offset-4 hover:text-[#9E5249]"
              >
                aurevanedigital@gmail.com
              </a>
            </p>
          </div>

          <div className="space-y-3 pt-8 border-t border-[#D9D0C3]/60">
            <h2 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal">
              2. Website Use &amp; Concept Portfolio
            </h2>
            <p>
              This website provides informational overviews of managed website subscriptions and local SEO services for trade contractors and home service businesses. Portfolio examples labeled &ldquo;Concept Project&rdquo; demonstrate architectural layout and conversion capabilities created by Aurevane Digital and do not represent endorsements by third parties.
            </p>
            <p>
              Submitting an inquiry or complimentary website check does not form a binding services contract until plan scope, billing terms, and deliverables are confirmed in a written agreement.
            </p>
          </div>

          <div className="space-y-3 pt-8 border-t border-[#D9D0C3]/60">
            <h2 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal">
              3. Subscription Pricing &amp; Project Terms
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="font-medium text-[#141210]">Essential ($297/month):</strong>{' '}
                Includes a custom website up to 5 pages, professional website copywriting, hosting and SSL, domain connection, mobile-responsive design, contact and quote request forms, click-to-call functionality, basic on-page SEO, Google Analytics and Search Console setup, website maintenance and security, 5 small website edits per month (up to 30 minutes each), and a monthly performance report.
              </li>
              <li>
                <strong className="font-medium text-[#141210]">Growth ($497/month):</strong>{' '}
                Includes everything in Essential, plus a custom website up to 10 pages, full website copywriting and conversion-focused messaging, Google Business Profile optimisation, ongoing monthly local SEO work, quote and job intake forms calibrated to your trade, dedicated location or service-area pages, monthly content and SEO updates, call and form conversion tracking, website maintenance, backups, and security updates, 10 small website edits per month (up to 30 minutes each), a monthly performance and SEO report, and priority email support.
              </li>
              <li>
                <strong className="font-medium text-[#141210]">Custom Plan:</strong>{' '}
                Custom quote scoped for multi-location operators, bespoke page counts, CRM or dispatch integrations, and tailored estimators.
              </li>
              <li>
                <strong className="font-medium text-[#141210]">Minimum Term &amp; First-Month Billing:</strong>{' '}
                Essential and Growth require a 3-month minimum commitment. The first month is split 50% to start work and 50% before launch, followed by monthly billing until cancelled.
              </li>
              <li>
                <strong className="font-medium text-[#141210]">Refunds:</strong>{' '}
                The first month&apos;s upfront 50% is refundable on written request within 7 days if work has not started. Once work has started, that payment is non-refundable. The second 50% due before launch is non-refundable once the website is delivered. Active monthly subscription fees are not refunded for a billing period that has already begun.
              </li>
              <li>
                <strong className="font-medium text-[#141210]">Monthly Edits &amp; Third-Party Costs:</strong>{' '}
                Included monthly edits (5 on Essential, 10 on Growth, up to 30 minutes each) cover routine updates within plan scope; structural additions outside scope are quoted separately. Domain registration (under your registrar account) and paid third-party tools or subscriptions are billed separately.
              </li>
              <li>
                <strong className="font-medium text-[#141210]">Client Content:</strong>{' '}
                You agree to provide text, images, logos, and access in a timely way. Delays may move the launch date. You confirm you own or have permission to use everything you provide to us.
              </li>
            </ul>
            {/* Legal review recommended before major changes */}
          </div>

          <div className="space-y-3 pt-8 border-t border-[#D9D0C3]/60">
            <h2 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal">
              4. Monthly Subscriptions, Renewal &amp; Cancellation
            </h2>
            <p>
              Essential ($297/month) and Growth ($497/month) carry a 3-month minimum commitment. After launch, monthly billing continues on your monthly schedule until cancelled.
            </p>
            {/* Legal review recommended before major changes */}
            <p>
              To cancel your subscription, email{' '}
              <a
                href="mailto:aurevanedigital@gmail.com"
                className="font-medium text-[#141210] underline underline-offset-4 hover:text-[#9E5249]"
              >
                aurevanedigital@gmail.com
              </a>{' '}
              at least 7 days before your next billing date. Cancellation takes effect at the end of the current billing period, or the end of the 3-month minimum if that is later. You will not be charged for any period after cancellation takes effect.
            </p>
          </div>

          <div className="space-y-3 pt-8 border-t border-[#D9D0C3]/60">
            <h2 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal">
              5. Search Rankings &amp; Performance Disclaimers
            </h2>
            {/* Legal review recommended before major changes */}
            <p>
              We focus on clean engineering, conversion structure, local SEO deliverables, and monthly reporting. We do not promise or guarantee specific Google search rankings, map-pack placements, or a fixed volume of leads or booked jobs. Results depend on factors outside our control, such as your local competition, market demand, pricing, and response time.
            </p>
          </div>

          <div className="space-y-3 pt-8 border-t border-[#D9D0C3]/60">
            <h2 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal">
              6. Rights, Liability &amp; Governing Law
            </h2>
            {/* Legal review recommended before major changes */}
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="font-medium text-[#141210]">Client Rights &amp; Managed Scope:</strong>{' '}
                You retain full rights to your domain name, supplied business copy, project photos, and customer leads. Website code, design templates, and proprietary components stay managed by Aurevane Digital while your subscription is active. Third-party assets such as fonts, stock images, and software libraries stay under their own licences. We may show the finished work in our portfolio unless you ask us in writing not to.
              </li>
              <li>
                <strong className="font-medium text-[#141210]">Limitation of Liability:</strong>{' '}
                To the maximum extent permitted by law, Aurevane Digital is not liable for indirect or consequential losses, including lost profits, lost leads, or lost business. Our total liability for any claim is limited to the fees you paid us in the 3 months before the claim. Nothing in these terms excludes liability that cannot be excluded by law.
              </li>
              <li>
                <strong className="font-medium text-[#141210]">Indemnification:</strong>{' '}
                You agree to cover Aurevane Digital for claims arising from content you supply that infringes someone else&apos;s rights or is unlawful.
              </li>
              <li>
                <strong className="font-medium text-[#141210]">Governing Law:</strong>{' '}
                These terms are governed by the laws of Pakistan. If a dispute arises, both sides will first try to resolve it in good faith by email for 30 days.
              </li>
            </ul>
          </div>

          <div className="pt-8 border-t border-[#D9D0C3]/60 flex flex-wrap items-center gap-6 text-xs">
            <Link
              to="/privacy"
              className="font-semibold uppercase tracking-wider text-[#9E5249] hover:text-[#141210] underline underline-offset-4"
            >
              Read Privacy Policy
            </Link>
            <Link
              to="/packages"
              className="font-semibold uppercase tracking-wider text-[#141210] hover:text-[#9E5249] underline underline-offset-4"
            >
              View Packages &amp; Pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
