import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Clock,
  Plus,
  ShieldCheck,
  HelpCircle,
  ChevronDown,
  ArrowRight,
  CreditCard,
  Layers,
} from 'lucide-react';
import {
  PACKAGES_PAGE_TIERS,
  PACKAGES_PAYMENT_NOTE,
  PACKAGES_ADDONS,
  WEBSITE_CARE_PLAN_CARD,
  PACKAGES_FAQS,
} from '../data/packages';
import { ServicePackage } from '../types';
import { SEO } from '../components/SEO';
import { MagneticWrap } from '../components/MagneticButton';
import { getSeo } from '../data/seoRoutes';
import { buildPackagesSchema } from '../utils/schema';

interface PackagesPageProps {
  onSelectPackage?: (pkg: ServicePackage) => void;
}

export const PackagesPage: React.FC<PackagesPageProps> = ({
  onSelectPackage: _onSelectPackage,
}) => {
  const s = getSeo('/packages');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const faqs = PACKAGES_FAQS;

  const jsonLd = useMemo(
    () => buildPackagesSchema(s.description, faqs),
    [s.description, faqs]
  );

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <>
      <SEO
        title={s.title}
        description={s.description}
        canonicalPath="/packages"
        jsonLd={jsonLd}
      />

      {/* 1. HERO MASTHEAD */}
      <section className="w-full pt-32 pb-16 px-6 md:px-12 lg:px-16 bg-[#F5EDE2] border-b border-[#D9D0C3]/60">
        <div className="max-w-7xl mx-auto">
          <div data-reveal="heading" className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#9E5249] font-bold">
                Transparent Investment
              </span>
              <div data-reveal="line" className="h-px w-10 bg-[#9E5249]/40" />
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#141210] font-normal leading-[1.1] mb-6">
              {s.h1}
            </h1>

            <p className="text-sm md:text-base text-[#59544E] font-light leading-relaxed">
              Clear website design packages and monthly local growth plans for home service businesses, with deliverables and payment terms defined before we start.
            </p>
          </div>
        </div>
      </section>

      {/* 2. PACKAGE CARDS + PAYMENT NOTE + ADD-ONS + CARE PLAN */}
      <section className="w-full py-20 px-6 md:px-12 lg:px-16 bg-[#FAF6F0] border-b border-[#D9D0C3]/60">
        <div className="max-w-7xl mx-auto">
          {/* 4 TIERS */}
          <div
            data-reveal="stagger-group"
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch"
          >
            {PACKAGES_PAGE_TIERS.map((tier) => {
              const isFeatured = Boolean(tier.featured);

              return (
                <div
                  key={tier.id}
                  data-reveal-item
                  className={`card-editorial p-7 rounded-sm flex flex-col justify-between relative ${
                    isFeatured
                      ? 'border-2 border-[#9E5249] shadow-[0_18px_45px_-16px_rgba(158,82,73,0.35)] ring-1 ring-[#9E5249]/25 bg-[#FAF6F0]'
                      : 'bg-[#F5EDE2] border border-[#D9D0C3] hover:border-[#9E5249]/60 hover:shadow-md'
                  }`}
                >
                  {tier.badge && (
                    <div
                      className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-0.5 text-[9px] uppercase tracking-[0.2em] font-bold rounded-full shadow-xs whitespace-nowrap ${
                        isFeatured
                          ? 'bg-[#9E5249] text-white'
                          : 'bg-[#141210] text-[#FAF6F0]'
                      }`}
                    >
                      {tier.badge}
                    </div>
                  )}

                  <div>
                    <div className="flex flex-col gap-1 pb-4 border-b border-[#D9D0C3]/70">
                      <h2
                        className={`text-xs uppercase tracking-widest font-bold ${
                          isFeatured ? 'text-[#9E5249]' : 'text-[#141210]'
                        }`}
                      >
                        {tier.name}
                      </h2>
                      <span
                        className={`text-[10px] uppercase tracking-wider font-semibold ${
                          isFeatured ? 'text-[#9E5249]' : 'text-[#59544E]'
                        }`}
                      >
                        {tier.subtitleTag}
                      </span>
                    </div>

                    <div className="my-5">
                      <div className="font-serif text-2xl md:text-[1.75rem] text-[#141210] font-normal leading-snug">
                        {tier.price}
                      </div>

                      {tier.subline && (
                        <p className="text-xs text-[#9E5249] mt-2 font-medium leading-relaxed">
                          {tier.subline}
                        </p>
                      )}

                      {tier.delivery && (
                        <div className="flex items-center gap-1.5 mt-2.5 text-[11px] text-[#59544E] font-medium">
                          <Clock className="w-3.5 h-3.5 text-[#7F6029] shrink-0" />
                          <span>Delivery: {tier.delivery}</span>
                        </div>
                      )}
                    </div>

                    <ul className="flex flex-col gap-2.5 my-5 text-xs text-[#59544E] border-t border-[#D9D0C3]/50 pt-5">
                      {tier.includes.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isFeatured ? 'text-[#9E5249]' : 'text-[#7F6029]'
                            }`}
                          />
                          <span
                            className={
                              idx === 0 && isFeatured ? 'text-[#141210] font-medium' : ''
                            }
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4">
                    <Link
                      to={tier.ctaTo}
                      className={`btn-editorial w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 text-[11px] font-semibold uppercase tracking-widest rounded-sm group ${
                        isFeatured
                          ? 'bg-[#9E5249] text-white hover:bg-[#A55A50] shadow-xs'
                          : 'bg-[#141210] text-[#FAF6F0] hover:bg-[#34302D]'
                      }`}
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                    </Link>

                    <p className="mt-3 text-[11px] text-[#59544E] font-light leading-relaxed">
                      {tier.id === 'growth-partner' ? (
                        <>
                          $750 upfront setup (50% deposit to begin, 50% before launch) + $350/month billed monthly after launch. You can cancel anytime by emailing{' '}
                          <a
                            href="mailto:aurevanedigital@gmail.com"
                            className="font-medium text-[#141210] underline underline-offset-4 hover:text-[#9E5249]"
                          >
                            aurevanedigital@gmail.com
                          </a>{' '}
                          at least 7 days before your next billing date. Cancellation takes effect at the end of the current billing period, or the end of the 3-month minimum if that is later. You will not be charged for any period after cancellation takes effect.
                        </>
                      ) : tier.id === 'professional' ? (
                        'From $1,500 one-time. Payment terms: 50% deposit to begin, 50% before launch.'
                      ) : tier.id === 'essential' ? (
                        'From $1,000 one-time. Payment terms: 50% deposit to begin, 50% before launch.'
                      ) : (
                        'Custom one-time quote. Payment terms: 50% deposit to begin, 50% before launch.'
                      )}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* PAYMENT NOTE DIRECTLY UNDER TIERS */}
          <p
            data-reveal="fade"
            className="mt-6 text-center text-xs text-[#59544E] font-light tracking-wide"
          >
            {PACKAGES_PAYMENT_NOTE}
          </p>

          {/* ADD-ONS ROW (4 COMPACT CARDS) */}
          <div className="mt-16 pt-12 border-t border-[#D9D0C3]/70">
            <div data-reveal="heading" className="mb-8">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#9E5249] font-bold">
                Optional Enhancements
              </span>
              <h2 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal mt-1.5">
                Add-Ons
              </h2>
            </div>

            <div
              data-reveal="stagger-group"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {PACKAGES_ADDONS.map((addon) => (
                <div
                  key={addon.id}
                  data-reveal-item
                  className="card-editorial p-5 bg-[#F5EDE2] border border-[#D9D0C3] hover:border-[#9E5249]/60 rounded-sm flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-start gap-2">
                        <Plus className="w-3.5 h-3.5 text-[#9E5249] shrink-0 mt-1" />
                        <h3 className="font-serif text-base text-[#141210] font-normal leading-snug">
                          {addon.name}
                        </h3>
                      </div>
                    </div>
                    <p className="text-xs text-[#59544E] font-light leading-relaxed">
                      {addon.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#D9D0C3]/60 text-xs font-mono font-semibold text-[#9E5249]">
                    {addon.price}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 text-[11px] text-[#59544E] font-light leading-relaxed">
              Add-ons are one-time additions following our 50% deposit, 50% before launch schedule. Any optional monthly maintenance or SEO plan renews monthly until cancelled by emailing{' '}
              <a
                href="mailto:aurevanedigital@gmail.com"
                className="font-medium text-[#141210] underline underline-offset-4 hover:text-[#9E5249]"
              >
                aurevanedigital@gmail.com
              </a>
              .
            </p>

            {/* WEBSITE CARE PLAN CARD UNDER ADD-ONS */}
            <div
              data-reveal="fade"
              className="mt-6 p-6 md:p-7 bg-[#F5EDE2] border border-[#D9D0C3] hover:border-[#9E5249]/60 rounded-sm flex flex-col md:flex-row md:items-center md:justify-between gap-5"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-serif text-xl text-[#141210] font-normal">
                    {WEBSITE_CARE_PLAN_CARD.name}
                  </h3>
                  <span className="font-mono text-sm font-semibold text-[#9E5249]">
                    {WEBSITE_CARE_PLAN_CARD.price}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-0.5 bg-[#FAF6F0] border border-[#D9D0C3] text-[#59544E] rounded-xs">
                    {WEBSITE_CARE_PLAN_CARD.availability}
                  </span>
                </div>
                <p className="text-xs md:text-sm text-[#59544E] font-light">
                  Includes {WEBSITE_CARE_PLAN_CARD.includes}.
                </p>
                <p className="text-[11px] text-[#59544E] font-light leading-relaxed">
                  $150/month billed monthly; renews monthly until cancelled. You can cancel anytime by emailing{' '}
                  <a
                    href="mailto:aurevanedigital@gmail.com"
                    className="font-medium text-[#141210] underline underline-offset-4 hover:text-[#9E5249]"
                  >
                    aurevanedigital@gmail.com
                  </a>{' '}
                  at least 7 days before your next billing date. Cancellation takes effect at the end of the current billing period, or the end of the 3-month minimum if that is later. You will not be charged for any period after cancellation takes effect.
                </p>
              </div>
              <Link
                to={WEBSITE_CARE_PLAN_CARD.ctaTo}
                className="btn-editorial shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#141210] text-[#FAF6F0] hover:bg-[#34302D] text-[11px] font-semibold uppercase tracking-widest rounded-sm group"
              >
                <span>{WEBSITE_CARE_PLAN_CARD.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PAYMENT TERMS */}
      <section className="w-full py-16 px-6 md:px-12 lg:px-16 bg-[#F5EDE2] border-b border-[#D9D0C3]/60">
        <div className="max-w-7xl mx-auto">
          <div data-reveal="heading" className="max-w-2xl mb-10">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#9E5249] font-bold">
              Payment Structure
            </span>
            <h2 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal mt-2">
              How Billing Works
            </h2>
          </div>

          <div
            data-reveal="stagger-group"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div
              data-reveal-item
              className="card-editorial p-7 bg-[#FAF6F0] border border-[#D9D0C3] rounded-sm hover:border-[#9E5249]/60"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <Layers className="w-5 h-5 text-[#9E5249]" />
                <h3 className="font-serif text-xl text-[#141210] font-normal">
                  Website Builds &amp; Setup
                </h3>
              </div>
              <ul className="space-y-2.5 text-xs md:text-sm text-[#59544E] font-light">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7F6029] shrink-0 mt-0.5" />
                  <span>50% deposit to begin, 50% before launch. No hidden fees.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7F6029] shrink-0 mt-0.5" />
                  <span>Applies to Essential, Professional, Enterprise, and Growth Partner upfront fees.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7F6029] shrink-0 mt-0.5" />
                  <span>Final scope and deliverables confirmed in writing before work starts.</span>
                </li>
              </ul>
            </div>

            <div
              data-reveal-item
              className="card-editorial p-7 bg-[#FAF6F0] border border-[#D9D0C3] rounded-sm hover:border-[#9E5249]/60"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <CreditCard className="w-5 h-5 text-[#9E5249]" />
                <h3 className="font-serif text-xl text-[#141210] font-normal">
                  Growth Partner &amp; Care Plan
                </h3>
              </div>
              <ul className="space-y-2.5 text-xs md:text-sm text-[#59544E] font-light">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7F6029] shrink-0 mt-0.5" />
                  <span>Monthly plan billed after launch.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7F6029] shrink-0 mt-0.5" />
                  <span>
                    Growth Partner ($350/month) covers ongoing Google Business Profile and local search campaigns—such as our{' '}
                    <Link
                      to="/junk-removal-seo"
                      className="font-medium text-[#9E5249] hover:text-[#141210] underline underline-offset-4 transition-colors"
                    >
                      junk removal SEO services
                    </Link>
                    —with a 3-month minimum, then month-to-month. Hauling operators can also read our guide on{' '}
                    <Link
                      to="/blog/local-seo-for-junk-removal-companies"
                      className="font-medium text-[#9E5249] hover:text-[#141210] underline underline-offset-4 transition-colors"
                    >
                      local SEO for junk removal
                    </Link>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7F6029] shrink-0 mt-0.5" />
                  <span>
                    Optional Website Care Plan ($150/month) covers hosting, updates, small edits, and uptime monitoring, renewing monthly until cancelled by emailing{' '}
                    <a
                      href="mailto:aurevanedigital@gmail.com"
                      className="font-medium text-[#141210] underline underline-offset-4 hover:text-[#9E5249]"
                    >
                      aurevanedigital@gmail.com
                    </a>
                    .
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <p className="mt-6 text-xs text-[#59544E] font-light leading-relaxed">
            Payment &amp; Guarantee Notice: One-time builds require 50% deposit to begin and 50% before launch. Monthly plans ($350/month Growth Partner after a 3-month minimum, and $150/month Website Care Plan) are billed monthly and renew automatically until cancelled. You can cancel anytime by emailing{' '}
            <a
              href="mailto:aurevanedigital@gmail.com"
              className="font-medium text-[#141210] underline underline-offset-4 hover:text-[#9E5249]"
            >
              aurevanedigital@gmail.com
            </a>{' '}
            at least 7 days before your next billing date. Cancellation takes effect at the end of the current billing period, or the end of the 3-month minimum if that is later. You will not be charged for any period after cancellation takes effect. We do not guarantee specific Google rankings or a set volume of leads. A booked enquiry is a genuine request from a real potential customer of your business, received through your website contact form, phone call, or booking tool, asking for a quote, estimate, or appointment. Spam, duplicates, test submissions, and enquiries from your own staff, family, or competitors do not count.
          </p>
        </div>
      </section>

      {/* 4. TRUST TRIO */}
      <section className="w-full py-16 px-6 md:px-12 lg:px-16 bg-[#FAF6F0] border-b border-[#D9D0C3]/60">
        <div className="max-w-7xl mx-auto">
          <div
            data-reveal="stagger-group"
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <div data-reveal-item className="flex items-start gap-4">
              <ShieldCheck className="w-6 h-6 text-[#9E5249] shrink-0 mt-1" />
              <div>
                <h3 className="font-serif text-lg text-[#141210] mb-1">100% Code Ownership</h3>
                <p className="text-xs text-[#59544E] leading-relaxed font-light">
                  You own all design files, production code, and domains upon final payment. No lock-in or proprietary agency platforms.
                </p>
              </div>
            </div>

            <div data-reveal-item className="flex items-start gap-4">
              <Clock className="w-6 h-6 text-[#9E5249] shrink-0 mt-1" />
              <div>
                <h3 className="font-serif text-lg text-[#141210] mb-1">Milestone Accountability</h3>
                <p className="text-xs text-[#59544E] leading-relaxed font-light">
                  Clear delivery timelines backed by structured progress reviews and staging access before launch.
                </p>
              </div>
            </div>

            <div data-reveal-item className="flex items-start gap-4">
              <HelpCircle className="w-6 h-6 text-[#9E5249] shrink-0 mt-1" />
              <div>
                <h3 className="font-serif text-lg text-[#141210] mb-1">Questions on Scope?</h3>
                <p className="text-xs text-[#59544E] leading-relaxed font-light">
                  Reach out for a direct consultation to confirm exactly which package aligns with your target service area.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ ACCORDION */}
      <section className="w-full py-20 px-6 md:px-12 lg:px-16 bg-[#F5EDE2] border-b border-[#D9D0C3]/60">
        <div className="max-w-4xl mx-auto">
          <div data-reveal="heading" className="text-center mb-12">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#9E5249] font-bold">
              Common Questions
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-[#141210] font-normal mt-2 mb-3">
              Packages &amp; Pricing FAQ
            </h2>
            <p className="text-xs md:text-sm text-[#59544E] font-light">
              Clear answers on Growth Partner, one-time packages, Care Plan maintenance, and billing terms.
            </p>
          </div>

          <div data-reveal="fade" className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              const qId = `pkg-faq-q-${idx}`;
              const aId = `pkg-faq-a-${idx}`;
              return (
                <div
                  key={idx}
                  className="bg-[#FAF6F0] border border-[#D9D0C3] rounded-sm overflow-hidden transition-colors duration-200 hover:border-[#B89255]"
                >
                  <h3>
                    <button
                      type="button"
                      id={qId}
                      aria-expanded={isOpen}
                      aria-controls={aId}
                      onClick={() => toggleFaq(idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FAF6F0]/80 transition-colors focus-visible:outline-2 focus-visible:outline-[#9E5249]"
                    >
                      <span className="font-serif text-base md:text-lg text-[#141210] font-normal">
                        {faq.q}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="shrink-0"
                        aria-hidden="true"
                      >
                        <ChevronDown className="w-4 h-4 text-[#9E5249]" />
                      </motion.span>
                    </button>
                  </h3>

                  <motion.div
                    id={aId}
                    role="region"
                    aria-labelledby={qId}
                    aria-hidden={!isOpen}
                    initial={false}
                    animate={{
                      height: isOpen ? 'auto' : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 py-5 text-xs md:text-sm text-[#59544E] font-light leading-relaxed border-t border-[#D9D0C3]/50">
                      <p>{faq.a}</p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA BAND */}
      <section className="w-full py-20 px-6 md:px-12 lg:px-16 bg-[#141210] text-[#FAF6F0] text-center">
        <div data-reveal="fade" className="max-w-3xl mx-auto space-y-6">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#B89255] font-bold">
            Start Your Project
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-white leading-tight">
            Ready to build a stronger website for your business?
          </h2>
          <p className="text-xs sm:text-sm text-[#D9D0C3] font-light leading-relaxed max-w-xl mx-auto">
            Tell us about your trade, service area, and timeline to get started or request a custom quote.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticWrap className="w-full sm:w-auto">
              <Link
                to="/contact"
                className="btn-editorial block w-full sm:w-auto px-8 py-3.5 bg-[#9E5249] text-white hover:bg-[#A55A50] text-xs font-semibold uppercase tracking-[0.2em] rounded-sm cursor-pointer"
              >
                Start Growing
              </Link>
            </MagneticWrap>
            <MagneticWrap className="w-full sm:w-auto">
              <Link
                to="/contact"
                className="btn-editorial block w-full sm:w-auto px-8 py-3.5 bg-transparent border border-[#FAF6F0]/40 text-[#FAF6F0] hover:bg-[#FAF6F0]/10 text-xs font-semibold uppercase tracking-[0.2em] rounded-sm cursor-pointer"
              >
                Request a Quote
              </Link>
            </MagneticWrap>
          </div>
        </div>
      </section>
    </>
  );
};
