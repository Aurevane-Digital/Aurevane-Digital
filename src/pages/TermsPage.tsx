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
              Effective Date: December 6, 2026. These Terms govern the use of this website operated by Aurevane Digital and outline our standard commercial engagement framework.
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
              This website provides informational overviews of web design and local SEO services for trade contractors and home service businesses. Portfolio examples labeled &ldquo;Concept Project&rdquo; demonstrate architectural layout and conversion capabilities created by Aurevane Digital and do not represent endorsements by third parties.
            </p>
            <p>
              Submitting an inquiry or complimentary audit request does not form a binding services contract until deliverables, pricing, and timelines are confirmed in a written agreement.
            </p>
          </div>

          <div className="space-y-3 pt-8 border-t border-[#D9D0C3]/60">
            <h2 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal">
              3. Project Pricing, Deposits &amp; Ownership
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="font-medium text-[#141210]">Homepage Preview:</strong>{' '}
                As stated on our site, you see your homepage design before any deposit is required.
              </li>
              <li>
                <strong className="font-medium text-[#141210]">One-Time Website Builds:</strong>{' '}
                Standard payment schedule is 50% deposit to begin work and 50% before final launch and handover. Final project fees depend on agreed scope.
              </li>
              <li>
                <strong className="font-medium text-[#141210]">Source Code Ownership:</strong>{' '}
                Upon completion and full payment, 100% of your custom website source code transfers to you, with no proprietary platform lock-in.
              </li>
              <li>
                <strong className="font-medium text-[#141210]">Refunds:</strong>{' '}
                The 50% deposit is fully refundable on written request within 7 days if work has not started. Once work has started, the deposit is non-refundable. The remaining 50% is due before launch and is non-refundable once the website is delivered. Monthly fees are not refunded for a billing period that has already begun.
              </li>
              <li>
                <strong className="font-medium text-[#141210]">Revisions:</strong>{' '}
                Each package includes 2 rounds of revisions within the agreed scope. Extra rounds or new features are quoted separately.
              </li>
              <li>
                <strong className="font-medium text-[#141210]">Client Content:</strong>{' '}
                You agree to provide text, images, logos, and access in a timely way. Delays may move the launch date. You confirm you own or have permission to use everything you give us.
              </li>
            </ul>
            {/* Legal review recommended before major changes */}
          </div>

          <div className="space-y-3 pt-8 border-t border-[#D9D0C3]/60">
            <h2 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal">
              4. Recurring Monthly Plans, Auto-Renewal &amp; Cancellation
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="font-medium text-[#141210]">Growth Partner:</strong>{' '}
                $750 upfront setup + $350/month billed monthly after launch. Includes a 3-month minimum commitment, then renews monthly until cancelled. After the 3-month minimum, you may cancel anytime by emailing{' '}
                <a
                  href="mailto:aurevanedigital@gmail.com"
                  className="font-medium text-[#141210] underline underline-offset-4 hover:text-[#9E5249]"
                >
                  aurevanedigital@gmail.com
                </a>
                .
              </li>
              <li>
                <strong className="font-medium text-[#141210]">Optional Website Care Plan:</strong>{' '}
                $150/month billed monthly, optional on Essential and Professional builds. Renews monthly until cancelled by emailing{' '}
                <a
                  href="mailto:aurevanedigital@gmail.com"
                  className="font-medium text-[#141210] underline underline-offset-4 hover:text-[#9E5249]"
                >
                  aurevanedigital@gmail.com
                </a>
                .
              </li>
            </ul>
            {/* Legal review recommended before major changes */}
            <p>
              You can cancel anytime by emailing{' '}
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
              As stated in our Packages FAQ and terms, we do not guarantee specific Google search rankings or a fixed volume of leads or booked jobs.
            </p>
            <p>
              <strong className="font-medium text-[#141210]">Booked Enquiry Definition:</strong>{' '}
              A booked enquiry is a genuine request from a real potential customer of your business, received through your website contact form, phone call, or booking tool, asking for a quote, estimate, or appointment. Spam, duplicates, test submissions, and enquiries from your own staff, family, or competitors do not count.
            </p>
            <p>
              <strong className="font-medium text-[#141210]">Guarantee Disclaimer:</strong>{' '}
              Lead or enquiry guarantees apply only as described on the Packages page and depend on the booked-enquiry definition above. Results depend on factors outside our control, such as your market, pricing, and response time.
            </p>
          </div>

          <div className="space-y-3 pt-8 border-t border-[#D9D0C3]/60">
            <h2 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal">
              6. Limitation of Liability &amp; Governing Law
            </h2>
            {/* Legal review recommended before major changes */}
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="font-medium text-[#141210]">Limitation of Liability:</strong>{' '}
                To the maximum extent permitted by law, Aurevane Digital is not liable for indirect or consequential losses, including lost profits, lost leads, or lost business. Our total liability for any claim is limited to the fees you paid us in the 3 months before the claim. Nothing in these terms excludes liability that cannot be excluded by law.
              </li>
              <li>
                <strong className="font-medium text-[#141210]">Indemnification:</strong>{' '}
                You agree to cover Aurevane Digital for claims arising from content you supply that infringes someone else&apos;s rights or is unlawful.
              </li>
              <li>
                <strong className="font-medium text-[#141210]">Intellectual Property:</strong>{' '}
                Once you have paid in full, you own the final custom website design and content made for you. We keep rights to our pre-existing tools, templates, code components, and methods. Third-party assets such as fonts, stock images, and software libraries stay under their own licences. We may show the finished work in our portfolio unless you ask us in writing not to.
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
