import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { getSeo } from '../data/seoRoutes';
import { buildWebPageSchema } from '../utils/schema';
import { reopenCookieConsentBanner } from '../lib/consent';

export const PrivacyPage: React.FC = () => {
  const s = getSeo('/privacy');
  const jsonLd = useMemo(
    () =>
      buildWebPageSchema({
        path: '/privacy',
        name: s.title,
        description: s.description,
        pageType: 'WebPage',
        breadcrumbLabel: 'Privacy Policy',
      }),
    [s.title, s.description]
  );

  return (
    <>
      <SEO
        title={s.title}
        description={s.description}
        canonicalPath="/privacy"
        jsonLd={jsonLd}
      />

      {/* HERO MASTHEAD */}
      <section className="w-full pt-32 pb-16 px-6 md:px-12 lg:px-16 bg-[#F5EDE2] border-b border-[#D9D0C3]/60">
        <div className="max-w-7xl mx-auto">
          <div data-reveal="heading" className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#9E5249] font-bold">
                Legal &amp; Data Notice
              </span>
              <div data-reveal="line" className="h-px w-10 bg-[#9E5249]/40" />
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#141210] font-normal leading-[1.1] mb-6">
              {s.h1}
            </h1>

            {/* Legal review recommended before major changes */}
            <p className="text-sm md:text-base text-[#59544E] font-light leading-relaxed">
              Effective Date: December 6, 2026. This Privacy Policy explains how Aurevane Digital (&ldquo;we&rdquo;, &ldquo;us&rdquo;) handles information collected on this website.
            </p>
          </div>
        </div>
      </section>

      {/* PRIVACY SECTIONS */}
      <section className="w-full py-20 px-6 md:px-12 lg:px-16 bg-[#FAF6F0] border-b border-[#D9D0C3]/60">
        <div className="max-w-4xl mx-auto space-y-12 text-sm text-[#59544E] font-light leading-relaxed">
          <div className="space-y-3">
            <h2 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal">
              1. Who We Are &amp; Contact Information
            </h2>
            <p>
              Aurevane Digital is an online-only business operated from Pakistan. Contact us at{' '}
              <a
                href="mailto:aurevanedigital@gmail.com"
                className="font-medium text-[#141210] underline underline-offset-4 hover:text-[#9E5249]"
              >
                aurevanedigital@gmail.com
              </a>
              .
            </p>
          </div>

          <div className="space-y-3 pt-8 border-t border-[#D9D0C3]/60">
            <h2 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal">
              2. Information We Collect
            </h2>
            <p>
              This website is a public informational site with no user accounts, login portals, file uploads, or online checkout. We only receive personal information that you voluntarily enter into our forms:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="font-medium text-[#141210]">Project Inquiry &amp; Contact Forms:</strong>{' '}
                Your name, email address, optional phone number, business name/trade, and project message.
              </li>
              <li>
                <strong className="font-medium text-[#141210]">Complimentary Website Check Form:</strong>{' '}
                Your name, business name, website URL, email address, trade category, estimated contract size range, and optional evaluation notes.
              </li>
              <li>
                <strong className="font-medium text-[#141210]">Package Inquiry Modal:</strong>{' '}
                Selected package tier, optional add-ons, name, email address, business entity name, target launch window, and optional project notes.
              </li>
            </ul>
            {/* Legal review recommended before major changes */}
            <p>
              If you tick the optional box on our contact form, we may call or text the number you provide about your enquiry. Consent is not required to submit the form. Message and data rates may apply. You can opt out at any time by replying STOP or emailing us.
            </p>
          </div>

          <div className="space-y-3 pt-8 border-t border-[#D9D0C3]/60">
            <h2 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal">
              3. How Form Submissions &amp; Third-Party Services Work
            </h2>
            <p>
              Our font files are self-hosted directly from this domain so your browser does not send font requests to external Google Fonts servers.
            </p>
            {/* Legal review recommended before major changes */}
            <p>
              We use Vercel (website hosting), Web3Forms (form delivery), Gmail (email), and, only if you accept cookies, Google Tag Manager and Google Analytics. These providers process data on our behalf under their own privacy terms.
            </p>
            <p>
              We process your data based on your consent (cookies and optional contact), steps taken at your request before entering a contract, our legitimate interest in responding to enquiries and preventing spam, and legal obligations such as record keeping.
            </p>
          </div>

          <div className="space-y-3 pt-8 border-t border-[#D9D0C3]/60">
            <h2 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal">
              4. Cookies &amp; Analytics Consent
            </h2>
            <p>
              Optional analytics cookies via <strong className="font-medium text-[#141210]">Google Tag Manager</strong>{' '}
              (<code>GTM-K3C2NHXV</code>) are <strong className="font-medium text-[#141210]">not loaded by default</strong>. Google Tag Manager is only loaded after you click &ldquo;Accept&rdquo; on the cookie consent banner.
            </p>
            <p>
              If you click &ldquo;Decline&rdquo;, analytics scripts remain disabled. Your preference is stored locally in your browser&apos;s <code>localStorage</code> under key <code>aurevane_cookie_consent</code> so we remember your choice across visits.
            </p>
            <p>
              <button
                type="button"
                onClick={reopenCookieConsentBanner}
                className="text-xs font-semibold uppercase tracking-wider text-[#9E5249] hover:text-[#141210] underline underline-offset-4 cursor-pointer"
              >
                Update Cookie Preferences
              </button>
            </p>
          </div>

          <div className="space-y-3 pt-8 border-t border-[#D9D0C3]/60">
            <h2 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal">
              5. Data Retention &amp; Security
            </h2>
            {/* Legal review recommended before major changes */}
            <p>
              We keep enquiry emails for up to 24 months, and client and invoice records for up to 6 years for accounting. We protect data with HTTPS, access controls, and two-factor authentication on our accounts.
            </p>
          </div>

          <div className="space-y-3 pt-8 border-t border-[#D9D0C3]/60">
            <h2 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal">
              6. Your Privacy Rights
            </h2>
            {/* Legal review recommended before major changes */}
            <p>
              Depending on where you live, you may have the right to access, correct, delete, restrict, or object to our use of your data, and to withdraw consent at any time. Email{' '}
              <a
                href="mailto:aurevanedigital@gmail.com"
                className="font-medium text-[#141210] underline underline-offset-4 hover:text-[#9E5249]"
              >
                aurevanedigital@gmail.com
              </a>{' '}
              and we will respond within 30 days. If you are in the EU or UK, you may complain to your local data protection authority.
            </p>
            <p>
              We do not sell or share your personal information. California residents may request to know, correct, or delete their personal information by emailing us, and will not be treated differently for doing so.
            </p>
          </div>

          <div className="pt-8 border-t border-[#D9D0C3]/60 flex flex-wrap items-center gap-6 text-xs">
            <Link
              to="/terms"
              className="font-semibold uppercase tracking-wider text-[#9E5249] hover:text-[#141210] underline underline-offset-4"
            >
              Read Terms of Service
            </Link>
            <Link
              to="/contact"
              className="font-semibold uppercase tracking-wider text-[#141210] hover:text-[#9E5249] underline underline-offset-4"
            >
              Contact Aurevane Digital
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
