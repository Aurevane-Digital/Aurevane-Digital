import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Check,
  Minus,
  CheckCircle2,
  ShieldCheck,
  HelpCircle,
  ChevronDown,
  ArrowRight,
  Layers,
} from 'lucide-react';
import {
  SUBSCRIPTION_PLANS,
  SUBSCRIPTION_TERMS,
  PLAN_COMPARISON,
  PACKAGES_FAQS,
} from '../data/packages';
import { SubscriptionPlan } from '../types';
import { SEO } from '../components/SEO';
import { MagneticWrap } from '../components/MagneticButton';
import { getSeo } from '../data/seoRoutes';
import { buildPackagesSchema } from '../utils/schema';

interface PackagesPageProps {
  onSelectPackage?: (pkg: SubscriptionPlan) => void;
}

export const PackagesPage: React.FC<PackagesPageProps> = ({ onSelectPackage }) => {
  const s = getSeo('/packages');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const faqs = PACKAGES_FAQS;
  const customPlan = SUBSCRIPTION_PLANS.find((p) => p.id === 'custom') || SUBSCRIPTION_PLANS[2];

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
                Managed Website Subscriptions
              </span>
              <div data-reveal="line" className="h-px w-10 bg-[#9E5249]/40" />
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#141210] font-normal leading-[1.1] mb-6">
              {s.h1}
            </h1>

            <p className="text-sm md:text-base text-[#59544E] font-light leading-relaxed">
              Predictable monthly plans that cover your custom website, copywriting, hosting, SSL, and ongoing updates—built for contractors, home-service operators, and hauling fleets.
            </p>
          </div>
        </div>
      </section>

      {/* 2. 3 SUBSCRIPTION PLAN CARDS + 4-COLUMN TERMS STRIP */}
      <section className="w-full py-20 px-6 md:px-12 lg:px-16 bg-[#FAF6F0] border-b border-[#D9D0C3]/60">
        <div className="max-w-7xl mx-auto">
          <div
            data-reveal="stagger-group"
            className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch"
          >
            {SUBSCRIPTION_PLANS.map((plan) => {
              const isFeatured = plan.featured;
              const isCustom = plan.id === 'custom';

              return (
                <div
                  key={plan.id}
                  data-reveal-item
                  className={`card-editorial p-7 md:p-8 rounded-sm flex flex-col justify-between relative ${
                    isFeatured
                      ? 'bg-[#141210] text-[#FAF6F0] border border-[#B89255]/55 ring-1 ring-[#B89255]/25 shadow-[0_22px_50px_-18px_rgba(20,18,16,0.45)]'
                      : 'bg-[#F5EDE2] text-[#141210] border border-[#D9D0C3] hover:border-[#9E5249]/60 hover:shadow-md'
                  }`}
                >
                  {isFeatured && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-0.5 text-[9px] uppercase tracking-[0.2em] font-bold rounded-full shadow-xs whitespace-nowrap bg-[#B89255] text-[#141210]">
                      Recommended for growth
                    </div>
                  )}

                  <div>
                    <div
                      className={`pb-5 border-b ${
                        isFeatured ? 'border-[#D9D0C3]/20' : 'border-[#D9D0C3]/70'
                      }`}
                    >
                      <h2
                        className={`text-xs uppercase tracking-[0.2em] font-bold ${
                          isFeatured ? 'text-[#B89255]' : 'text-[#9E5249]'
                        }`}
                      >
                        {plan.name}
                      </h2>

                      <div
                        className="mt-4 flex items-baseline gap-1.5"
                        aria-label={
                          plan.price !== null
                            ? `${plan.priceLabel} per month`
                            : plan.priceLabel
                        }
                      >
                        <span
                          className={`font-serif text-4xl font-normal ${
                            isFeatured ? 'text-white' : 'text-[#141210]'
                          }`}
                        >
                          {plan.priceLabel}
                        </span>
                        {plan.period && (
                          <span
                            className={`text-sm font-light ${
                              isFeatured ? 'text-[#D9D0C3]' : 'text-[#59544E]'
                            }`}
                          >
                            {plan.period}
                          </span>
                        )}
                      </div>

                      <p
                        className={`mt-2 text-[11px] font-medium ${
                          isFeatured ? 'text-[#B89255]' : 'text-[#7F6029]'
                        }`}
                      >
                        {isCustom
                          ? 'Scoped to your locations and integrations'
                          : '3-month minimum · 50% to start, 50% before launch (first month)'}
                      </p>

                      <p
                        className={`mt-3 text-xs leading-relaxed font-light ${
                          isFeatured ? 'text-[#D9D0C3]' : 'text-[#59544E]'
                        }`}
                      >
                        {plan.positioning}
                      </p>
                    </div>

                    <div className="my-6">
                      {isFeatured && (
                        <p className="text-[11px] uppercase tracking-wider font-semibold text-[#B89255] mb-3.5">
                          Everything in Essential, plus:
                        </p>
                      )}

                      <ul
                        className={`flex flex-col gap-2.5 text-xs ${
                          isFeatured ? 'text-[#FAF6F0]/90' : 'text-[#59544E]'
                        }`}
                      >
                        {plan.features.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                isFeatured ? 'text-[#B89255]' : 'text-[#7F6029]'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectPackage?.(plan)}
                      className={`btn-editorial w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 text-[11px] font-semibold uppercase tracking-widest rounded-sm cursor-pointer group ${
                        isFeatured
                          ? 'bg-[#9E5249] text-white hover:bg-[#A55A50] shadow-xs'
                          : 'bg-[#141210] text-[#FAF6F0] hover:bg-[#34302D]'
                      }`}
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 4-COLUMN SUBSCRIPTION TERMS STRIP */}
          <div
            data-reveal="stagger-group"
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-8 border-t border-[#D9D0C3]/70"
          >
            <div
              data-reveal-item
              className="p-5 bg-[#F5EDE2] border border-[#D9D0C3] rounded-sm space-y-2"
            >
              <h3 className="text-xs uppercase tracking-wider font-bold text-[#141210]">
                {SUBSCRIPTION_TERMS.billingSetup.title}
              </h3>
              <p className="text-xs text-[#59544E] font-light leading-relaxed">
                {SUBSCRIPTION_TERMS.billingSetup.summary}
              </p>
            </div>

            <div
              data-reveal-item
              className="p-5 bg-[#F5EDE2] border border-[#D9D0C3] rounded-sm space-y-2"
            >
              <h3 className="text-xs uppercase tracking-wider font-bold text-[#141210]">
                {SUBSCRIPTION_TERMS.cancellation.title}
              </h3>
              <p className="text-xs text-[#59544E] font-light leading-relaxed">
                Email{' '}
                <a
                  href="mailto:aurevanedigital@gmail.com"
                  className="font-medium text-[#141210] underline underline-offset-4 hover:text-[#9E5249]"
                >
                  aurevanedigital@gmail.com
                </a>{' '}
                at least 7 days before your next billing date. Cancellation takes effect at the end of the current billing period or the end of the 3-month minimum, whichever is later, with no further charges after it takes effect.
              </p>
            </div>

            <div
              data-reveal-item
              className="p-5 bg-[#F5EDE2] border border-[#D9D0C3] rounded-sm space-y-2"
            >
              <h3 className="text-xs uppercase tracking-wider font-bold text-[#141210]">
                {SUBSCRIPTION_TERMS.rightsScope.title}
              </h3>
              <p className="text-xs text-[#59544E] font-light leading-relaxed">
                {SUBSCRIPTION_TERMS.rightsScope.summary}
              </p>
            </div>

            <div
              data-reveal-item
              className="p-5 bg-[#F5EDE2] border border-[#D9D0C3] rounded-sm space-y-2"
            >
              <h3 className="text-xs uppercase tracking-wider font-bold text-[#141210]">
                {SUBSCRIPTION_TERMS.noGuarantees.title}
              </h3>
              <p className="text-xs text-[#59544E] font-light leading-relaxed">
                {SUBSCRIPTION_TERMS.noGuarantees.summary}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPARE THE PLANS TABLE (ESSENTIAL VS GROWTH) */}
      <section className="w-full py-20 px-6 md:px-12 lg:px-16 bg-[#F5EDE2] border-b border-[#D9D0C3]/60">
        <div className="max-w-5xl mx-auto">
          <div data-reveal="heading" className="mb-10">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#9E5249] font-bold">
              Side-by-Side Breakdown
            </span>
            <h2 className="font-serif text-2xl md:text-4xl text-[#141210] font-normal mt-2">
              Compare the plans
            </h2>
            <p className="text-xs md:text-sm text-[#59544E] font-light mt-2">
              See what separates Essential ($297/month) and Growth ($497/month) across pages, local SEO, and monthly support.
            </p>
          </div>

          <div
            data-reveal="fade"
            className="overflow-x-auto bg-[#FAF6F0] border border-[#D9D0C3] rounded-sm shadow-xs"
          >
            <table className="w-full min-w-[540px] border-collapse text-left">
              <caption className="sr-only">
                Feature comparison between Essential and Growth managed website subscription plans
              </caption>
              <thead>
                <tr className="border-b border-[#D9D0C3] bg-[#F5EDE2]">
                  <th
                    scope="col"
                    className="py-4 px-5 text-xs uppercase tracking-wider font-bold text-[#141210]"
                  >
                    Included Deliverable
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-5 text-xs uppercase tracking-wider font-bold text-[#141210] w-[28%]"
                  >
                    Essential <span className="block font-normal text-[#59544E] normal-case mt-0.5">$297/month</span>
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-5 text-xs uppercase tracking-wider font-bold text-[#9E5249] bg-[#ECE2D3]/60 w-[30%]"
                  >
                    Growth <span className="block font-normal text-[#141210] normal-case mt-0.5">$497/month</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D9D0C3]/60 text-xs md:text-sm">
                {PLAN_COMPARISON.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F5EDE2]/50 transition-colors">
                    <th scope="row" className="py-3.5 px-5 font-medium text-[#141210]">
                      {row.feature}
                    </th>
                    <td className="py-3.5 px-5 text-[#59544E]">
                      {row.essential === true ? (
                        <span className="inline-flex items-center gap-1.5 text-[#141210]">
                          <Check className="w-4 h-4 text-[#7F6029]" aria-hidden="true" />
                          <span className="sr-only">Included</span>
                        </span>
                      ) : row.essential === false ? (
                        <span className="inline-flex items-center text-[#59544E]/60">
                          <Minus className="w-4 h-4" aria-hidden="true" />
                          <span className="sr-only">Not included</span>
                        </span>
                      ) : (
                        <span>{row.essential}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-5 text-[#141210] font-medium bg-[#ECE2D3]/35">
                      {row.growth === true ? (
                        <span className="inline-flex items-center gap-1.5 text-[#9E5249]">
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span className="sr-only">Included</span>
                        </span>
                      ) : row.growth === false ? (
                        <span className="inline-flex items-center text-[#59544E]/60">
                          <Minus className="w-4 h-4" aria-hidden="true" />
                          <span className="sr-only">Not included</span>
                        </span>
                      ) : (
                        <span>{row.growth}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 text-xs md:text-sm text-[#59544E] font-light text-center">
            Need more?{' '}
            <button
              type="button"
              onClick={() => onSelectPackage?.(customPlan)}
              className="font-medium text-[#9E5249] hover:text-[#141210] underline underline-offset-4 cursor-pointer"
            >
              Ask us for a custom quote.
            </button>
          </p>
        </div>
      </section>

      {/* 4. 3-CARD TRUST STRIP */}
      <section className="w-full py-16 px-6 md:px-12 lg:px-16 bg-[#FAF6F0] border-b border-[#D9D0C3]/60">
        <div className="max-w-7xl mx-auto">
          <div
            data-reveal="stagger-group"
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <div data-reveal-item className="flex items-start gap-4">
              <ShieldCheck className="w-6 h-6 text-[#9E5249] shrink-0 mt-1" />
              <div>
                <h3 className="font-serif text-lg text-[#141210] mb-1">Fully managed</h3>
                <p className="text-xs text-[#59544E] leading-relaxed font-light">
                  Hosting, SSL, security updates, and monthly edits stay handled for you while your subscription is active.
                </p>
              </div>
            </div>

            <div data-reveal-item className="flex items-start gap-4">
              <Layers className="w-6 h-6 text-[#9E5249] shrink-0 mt-1" />
              <div>
                <h3 className="font-serif text-lg text-[#141210] mb-1">Clear monthly scope</h3>
                <p className="text-xs text-[#59544E] leading-relaxed font-light">
                  Every deliverable—page count, edits per month, SEO work, and reporting—is defined clearly from day one.
                </p>
              </div>
            </div>

            <div data-reveal-item className="flex items-start gap-4">
              <HelpCircle className="w-6 h-6 text-[#9E5249] shrink-0 mt-1" />
              <div>
                <h3 className="font-serif text-lg text-[#141210] mb-1">Questions on scope?</h3>
                <p className="text-xs text-[#59544E] leading-relaxed font-light">
                  Email us or check our{' '}
                  <Link
                    to="/junk-removal-seo"
                    className="font-medium text-[#9E5249] hover:text-[#141210] underline underline-offset-4"
                  >
                    junk removal SEO services
                  </Link>{' '}
                  or{' '}
                  <Link
                    to="/contact"
                    className="font-medium text-[#9E5249] hover:text-[#141210] underline underline-offset-4"
                  >
                    contact page
                  </Link>{' '}
                  before getting started.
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
              Subscription &amp; Billing FAQ
            </h2>
            <p className="text-xs md:text-sm text-[#59544E] font-light">
              Answers on Essential, Growth, Custom quotes, monthly edits, and cancellation terms.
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

      {/* 6. BOTTOM DARK CTA BAND */}
      <section className="w-full py-20 px-6 md:px-12 lg:px-16 bg-[#141210] text-[#FAF6F0] text-center">
        <div data-reveal="fade" className="max-w-3xl mx-auto space-y-6">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#B89255] font-bold">
            Get Started
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-white leading-tight">
            Not sure which plan fits?
          </h2>
          <p className="text-xs sm:text-sm text-[#D9D0C3] font-light leading-relaxed max-w-xl mx-auto">
            Share your trade, service territory, and website goals, and we will help you pick between Essential, Growth, or a scoped Custom build.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticWrap className="w-full sm:w-auto">
              <Link
                to="/contact"
                className="btn-editorial block w-full sm:w-auto px-8 py-3.5 bg-[#9E5249] text-white hover:bg-[#A55A50] text-xs font-semibold uppercase tracking-[0.2em] rounded-sm cursor-pointer"
              >
                Talk to Us
              </Link>
            </MagneticWrap>
          </div>
        </div>
      </section>
    </>
  );
};
