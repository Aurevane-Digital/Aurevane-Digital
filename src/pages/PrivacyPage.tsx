import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { getSeo } from '../data/seoRoutes';
import { buildWebPageSchema } from '../utils/schema';
import {
  ConsentStatus,
  getStoredConsent,
  isGlobalPrivacyControlEnabled,
  saveConsent,
} from '../lib/consent';

export const PrivacyPage: React.FC = () => {
  const s = getSeo('/privacy');
  const [gpcEnabled, setGpcEnabled] = useState(false);
  const [consent, setConsent] = useState<ConsentStatus>('accepted');

  useEffect(() => {
    setGpcEnabled(isGlobalPrivacyControlEnabled());
    setConsent(getStoredConsent() === 'declined' ? 'declined' : 'accepted');
  }, []);

  const analyticsOn = !gpcEnabled && consent !== 'declined';

  const handleToggleAnalytics = () => {
    if (gpcEnabled) return;
    const nextStatus: ConsentStatus = analyticsOn ? 'declined' : 'accepted';
    saveConsent(nextStatus);
    setConsent(nextStatus);
    window.location.reload();
  };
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
              Last updated: 13 December 2026. This Privacy Policy explains how Aurevane Digital (&ldquo;we&rdquo;, &ldquo;us&rdquo;) handles information collected on this website.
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
                <strong className="font-medium text-[#141210]">Plan Inquiry Modal:</strong>{' '}
                Selected subscription plan, name, email address, business name, target launch window, and optional project notes.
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
              We use Vercel (website hosting), Web3Forms (form delivery), Gmail (email), Google Tag Manager, and Google Analytics. These providers process data on our behalf under their own privacy terms.
            </p>
            <p>
              We process your data based on your consent (optional phone/SMS contact), steps taken at your request before entering a contract, our legitimate interest in measuring site usage, responding to enquiries, and preventing spam, and legal obligations such as record keeping.
            </p>
          </div>

          <div className="space-y-3 pt-8 border-t border-[#D9D0C3]/60">
            <h2 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal">
              4. Cookies &amp; Analytics
            </h2>
            <p>
              <strong className="font-medium text-[#141210]">Google Tag Manager</strong>{' '}
              (<code>GTM-K3C2NHXV</code>) and <strong className="font-medium text-[#141210]">Google Analytics</strong> load by default to measure site usage and use cookies or similar identifiers.
            </p>
            <p>
              You can turn analytics off at any time using the button below. Your choice is stored locally in your browser&apos;s <code>localStorage</code> under key <code>aurevane_cookie_consent</code>, and we also honour Global Privacy Control signals sent by your browser.
            </p>
            <div className="pt-2 space-y-2.5">
              <p className="text-xs font-medium text-[#141210]">
                {gpcEnabled
                  ? 'Analytics is off because your browser sends a Global Privacy Control signal.'
                  : `Current status: Analytics is ${analyticsOn ? 'on' : 'off'}. Changes apply from the next page load.`}
              </p>
              <button
                type="button"
                disabled={gpcEnabled}
                onClick={handleToggleAnalytics}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#141210] text-white rounded-sm hover:bg-[#34302D] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {analyticsOn ? 'Turn off analytics' : 'Turn on analytics'}
              </button>
            </div>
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
              California residents may request to know, correct, or delete their personal information, or opt out of analytics cookies and similar identifiers using the control above or Global Privacy Control, by emailing us, and will not be treated differently for doing so.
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
