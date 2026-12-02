import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Compass, Zap, Layers, CheckCircle2 } from 'lucide-react';
import { Hero } from '../components/Hero';
import { WebsiteCheckForm } from '../components/WebsiteCheckForm';
import { SEO } from '../components/SEO';
import { MagneticWrap } from '../components/MagneticButton';
import { getSeo } from '../data/seoRoutes';
import { buildHomeSchema } from '../utils/schema';
import { AuditReportData } from '../types';
import { SERVICE_IMAGES, GALLERY_IMAGES } from '../data/images';
import { EditorialImage } from '../components/EditorialImage';
import { CtaBannerBackground } from '../components/CtaBannerBackground';
import { TestimonialsSection } from '../components/TestimonialsSection';

interface HomePageProps {
  onAuditGenerated: (report: AuditReportData) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onAuditGenerated }) => {
  const navigate = useNavigate();
  const s = getSeo('/');
  const jsonLd = useMemo(() => buildHomeSchema(s.description), [s.description]);

  const portfolioHighlights = [
    {
      number: '01',
      title: 'Junk Bolt',
      trade: 'Junk Removal & Hauling',
      highlight: 'Interactive volume calculator with instant dispatch booking.',
    },
    {
      number: '02',
      title: 'Vision Excavation',
      trade: 'Excavation & Construction',
      highlight: 'Heavy earthworks portfolio and instant site-scope estimator.',
    },
    {
      number: '03',
      title: 'James Iron and Steel',
      trade: 'Steel & Metal Services',
      highlight: 'AISC certified commercial tender RFP pipeline.',
    },
    {
      number: '04',
      title: 'Action Electrical',
      trade: 'Electrical Services',
      highlight: 'High-voltage grid & emergency commercial MEP dispatch system.',
    },
    {
      number: '05',
      title: 'Storm Shield',
      trade: 'Roofing & Exterior Services',
      highlight: 'Residential restoration and automated drone intake funnel.',
    },
  ];

  const processSteps = [
    {
      num: '01',
      title: 'Strategic Trade Positioning',
      desc: 'We analyze your service area, high-margin jobs, and competitor gaps to establish an undeniable tier-one market presence.',
    },
    {
      num: '02',
      title: 'Architectural Editorial Craft',
      desc: 'Zero generic templates. We build bespoke layouts with archival typography, generous negative space, and custom quote tools.',
    },
    {
      num: '03',
      title: 'Conversion Funnels & Turnkey Handover',
      desc: 'Tested across mobile devices with instant lead alerts, local SEO schema, and 100% client code ownership upon launch.',
    },
  ];

  return (
    <>
      <SEO title={s.title} description={s.description} canonicalPath="/" jsonLd={jsonLd} />

      {/* 1. HERO SECTION */}
      <Hero
        onExploreWork={() => navigate('/our-work')}
        onRequestAudit={() => {
          const el = document.getElementById('website-check');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
          else navigate('/contact#website-check');
        }}
      />

      {/* 2. INDUSTRIES WE BUILD FOR */}
      <section className="w-full py-20 px-6 md:px-12 lg:px-16 bg-[#FAF6F0] border-b border-[#D9D0C3]/60">
        <div className="max-w-7xl mx-auto">
          <div data-reveal="heading" className="max-w-4xl mb-14">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#9E5249] font-bold block mb-3">
              Specialized Trade Focus
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#141210] font-normal leading-[1.15]">
              Websites That Turn Calls, Quotes and Bookings Into Jobs for Blue-Collar Businesses
            </h2>
            <p className="text-xs md:text-sm text-[#59544E] font-light leading-relaxed mt-4 max-w-2xl">
              Tailored digital platforms engineered specifically for trades, contractors, and local hauling fleets demanding more booked bids and dispatch calls.
            </p>
          </div>

          <div data-reveal="fade" className="mb-6 flex items-center justify-between">
            <h3 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal">
              Industries We Build For
            </h3>
          </div>

          {/* 6 Industry Cards */}
          <div
            data-reveal="stagger-group"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          >
            {/* Card 1: Junk Removal */}
            <Link
              to="/junk-removal-website-design"
              data-reveal-item
              className="card-editorial p-7 bg-[#F5EDE2] rounded-sm border border-[#D9D0C3] hover:border-[#9E5249] hover:shadow-md group flex flex-col justify-between"
            >
              <div>
                <div className="mb-5">
                  <EditorialImage
                    image={SERVICE_IMAGES['junk-removal']}
                    aspectClass="aspect-[4/3]"
                    roundedClass="rounded-sm"
                    hoverZoom
                  />
                </div>
                <span className="text-[10px] uppercase tracking-wider text-[#9E5249] font-semibold block mb-2">
                  Hauling &amp; Cleanouts
                </span>
                <h3 className="font-serif text-xl text-[#141210] group-hover:text-[#9E5249] transition-colors mb-3">
                  Junk Removal
                </h3>
                <p className="text-xs md:text-sm text-[#59544E] font-light leading-relaxed mb-4">
                  High-speed booking funnels, photo-upload estimators, and multi-truck dispatch management.
                </p>
              </div>
              <div className="pt-4 border-t border-[#D9D0C3]/60 flex items-center justify-between text-[11px] font-semibold text-[#141210] group-hover:text-[#9E5249]">
                <span>Explore Junk Removal</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </Link>

            {/* Card 2: Excavation */}
            <Link
              to="/excavation-company-website-design"
              data-reveal-item
              className="card-editorial p-7 bg-[#F5EDE2] rounded-sm border border-[#D9D0C3] hover:border-[#9E5249] hover:shadow-md group flex flex-col justify-between"
            >
              <div>
                <div className="mb-5">
                  <EditorialImage
                    image={SERVICE_IMAGES.excavation}
                    aspectClass="aspect-[4/3]"
                    roundedClass="rounded-sm"
                    hoverZoom
                  />
                </div>
                <span className="text-[10px] uppercase tracking-wider text-[#9E5249] font-semibold block mb-2">
                  Earthwork &amp; Site Prep
                </span>
                <h3 className="font-serif text-xl text-[#141210] group-hover:text-[#9E5249] transition-colors mb-3">
                  Excavation
                </h3>
                <p className="text-xs md:text-sm text-[#59544E] font-light leading-relaxed mb-4">
                  Civil bid intake forms, blueprint uploads, fleet capacity showcases, and regional mobilization zones.
                </p>
              </div>
              <div className="pt-4 border-t border-[#D9D0C3]/60 flex items-center justify-between text-[11px] font-semibold text-[#141210] group-hover:text-[#9E5249]">
                <span>Excavation company website design</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </Link>

            {/* Card 3: Electrical Contractors */}
            <Link
              to="/electrical-contractor-website-design"
              data-reveal-item
              className="card-editorial p-7 bg-[#F5EDE2] rounded-sm border border-[#D9D0C3] hover:border-[#9E5249] hover:shadow-md group flex flex-col justify-between"
            >
              <div>
                <div className="mb-5">
                  <EditorialImage
                    image={SERVICE_IMAGES.electrical}
                    aspectClass="aspect-[4/3]"
                    roundedClass="rounded-sm"
                    hoverZoom
                  />
                </div>
                <span className="text-[10px] uppercase tracking-wider text-[#9E5249] font-semibold block mb-2">
                  Licensed Trades
                </span>
                <h3 className="font-serif text-xl text-[#141210] group-hover:text-[#9E5249] transition-colors mb-3">
                  Electrical Contractors
                </h3>
                <p className="text-xs md:text-sm text-[#59544E] font-light leading-relaxed mb-4">
                  Emergency dispatch triggers, commercial panel bids, residential service calls, and verified credentials.
                </p>
              </div>
              <div className="pt-4 border-t border-[#D9D0C3]/60 flex items-center justify-between text-[11px] font-semibold text-[#141210] group-hover:text-[#9E5249]">
                <span>Explore Electrical</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </Link>

            {/* Card 4: General Contractors */}
            <Link
              to="/general-contractor-website-design"
              data-reveal-item
              className="card-editorial p-7 bg-[#F5EDE2] rounded-sm border border-[#D9D0C3] hover:border-[#9E5249] hover:shadow-md group flex flex-col justify-between"
            >
              <div>
                <div className="mb-5">
                  <EditorialImage
                    image={SERVICE_IMAGES['general-contracting']}
                    aspectClass="aspect-[4/3]"
                    roundedClass="rounded-sm"
                    hoverZoom
                  />
                </div>
                <span className="text-[10px] uppercase tracking-wider text-[#9E5249] font-semibold block mb-2">
                  Commercial &amp; Residential
                </span>
                <h3 className="font-serif text-xl text-[#141210] group-hover:text-[#9E5249] transition-colors mb-3">
                  General Contractors
                </h3>
                <p className="text-xs md:text-sm text-[#59544E] font-light leading-relaxed mb-4">
                  High-ticket project portfolios, architect &amp; engineer bid qualification, and milestone intake funnels.
                </p>
              </div>
              <div className="pt-4 border-t border-[#D9D0C3]/60 flex items-center justify-between text-[11px] font-semibold text-[#141210] group-hover:text-[#9E5249]">
                <span>Explore General Contractors</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </Link>

            {/* Card 5: Mobile Detailing */}
            <Link
              to="/mobile-detailing-website-design"
              data-reveal-item
              className="card-editorial p-7 bg-[#F5EDE2] rounded-sm border border-[#D9D0C3] hover:border-[#9E5249] hover:shadow-md group flex flex-col justify-between"
            >
              <div>
                <div className="mb-5">
                  <EditorialImage
                    image={SERVICE_IMAGES['mobile-detailing']}
                    aspectClass="aspect-[4/3]"
                    roundedClass="rounded-sm"
                    hoverZoom
                  />
                </div>
                <span className="text-[10px] uppercase tracking-wider text-[#9E5249] font-semibold block mb-2">
                  Automotive Care
                </span>
                <h3 className="font-serif text-xl text-[#141210] group-hover:text-[#9E5249] transition-colors mb-3">
                  Mobile Detailing
                </h3>
                <p className="text-xs md:text-sm text-[#59544E] font-light leading-relaxed mb-4">
                  Package tier selectors, mobile unit service perimeters, and direct online booking calendar workflows.
                </p>
              </div>
              <div className="pt-4 border-t border-[#D9D0C3]/60 flex items-center justify-between text-[11px] font-semibold text-[#141210] group-hover:text-[#9E5249]">
                <span>Explore Mobile Detailing</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </Link>

            {/* Card 6: Home Services */}
            <Link
              to="/home-services-website-design"
              data-reveal-item
              className="card-editorial p-7 bg-[#F5EDE2] rounded-sm border border-[#D9D0C3] hover:border-[#9E5249] hover:shadow-md group flex flex-col justify-between"
            >
              <div>
                <div className="mb-5">
                  <EditorialImage
                    image={SERVICE_IMAGES['home-services']}
                    aspectClass="aspect-[4/3]"
                    roundedClass="rounded-sm"
                    hoverZoom
                  />
                </div>
                <span className="text-[10px] uppercase tracking-wider text-[#9E5249] font-semibold block mb-2">
                  Residential Services
                </span>
                <h3 className="font-serif text-xl text-[#141210] group-hover:text-[#9E5249] transition-colors mb-3">
                  Home Services
                </h3>
                <p className="text-xs md:text-sm text-[#59544E] font-light leading-relaxed mb-4">
                  Plumbers, HVAC technicians, roofers, and landscapers who need phones ringing every morning.
                </p>
              </div>
              <div className="pt-4 border-t border-[#D9D0C3]/60 flex items-center justify-between text-[11px] font-semibold text-[#141210] group-hover:text-[#9E5249]">
                <span>Explore Home Services</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </Link>
          </div>

          {/* Text link row to Contractor Website Design & Website Redesign */}
          <div
            data-reveal="fade"
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs md:text-sm text-[#59544E] font-light mb-16 pt-4 border-t border-[#D9D0C3]/50"
          >
            <span>Looking for broader contractor web design or an existing site upgrade?</span>
            <Link
              to="/contractor-website-design"
              className="font-medium text-[#141210] hover:text-[#9E5249] underline underline-offset-4 flex items-center gap-1 transition-colors group"
            >
              Contractor Website Design{' '}
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
            </Link>
            <span className="text-[#D9D0C3] hidden sm:inline">|</span>
            <Link
              to="/website-redesign"
              className="font-medium text-[#141210] hover:text-[#9E5249] underline underline-offset-4 flex items-center gap-1 transition-colors group"
            >
              Website Redesign{' '}
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
            </Link>
          </div>

          {/* Dedicated "Industries we serve" Section linking all 8 niche SEO pages + /industries hub */}
          <div className="border-t border-[#D9D0C3] pt-16 mb-16">
            <div
              data-reveal="heading"
              className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
            >
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#9E5249] font-bold">
                  Niche Trade Solutions
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#141210] font-normal mt-2">
                  Industries We Serve
                </h2>
              </div>
              <Link
                to="/industries"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9E5249] hover:text-[#141210] transition-colors group"
              >
                <span>View All Industries</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>

            <div
              data-reveal="stagger-group"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {[
                {
                  label: 'Excavation Contractors',
                  desc: 'Civil bid intakes, grading plan uploads & fleet showcases.',
                  to: '/excavation-company-website-design',
                  cta: 'Excavation company web design',
                },
                {
                  label: 'Junk Removal Companies',
                  desc: 'Instant photo quotes, truck-load guides & tap-to-call.',
                  to: '/junk-removal-website-design',
                  cta: 'Junk removal website design',
                },
                {
                  label: 'Septic Contractors',
                  desc: '24/7 emergency dispatch calls & tank-pumping intake.',
                  to: '/septic-contractor-website-design',
                  cta: 'Septic contractor web design',
                },
                {
                  label: 'Land Clearing & Mulching',
                  desc: 'Acreage quote forms & overgrown lot galleries.',
                  to: '/land-clearing-website-design',
                  cta: 'Land clearing website design',
                },
                {
                  label: 'Fence Companies',
                  desc: 'Material comparison galleries & footage estimate forms.',
                  to: '/fence-company-website-design',
                  cta: 'Fence company website design',
                },
                {
                  label: 'Mobile Detailing',
                  desc: 'Vehicle package tiers, ZIP zones & booking funnels.',
                  to: '/mobile-detailing-website-design',
                  cta: 'Mobile detailing web design',
                },
                {
                  label: 'Electrical Contractors',
                  desc: 'Licensed trust badges, panel upgrades & emergency dispatch.',
                  to: '/electrical-contractor-website-design',
                  cta: 'Electrician website design',
                },
                {
                  label: 'Roofing Contractors',
                  desc: 'Storm-season inspection booking & insurance-claim pages.',
                  to: '/roofing-website-design',
                  cta: 'Roofing website design',
                },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  data-reveal-item
                  className="card-editorial p-5 bg-[#F5EDE2] rounded-sm border border-[#D9D0C3] hover:border-[#9E5249] group flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-serif text-lg text-[#141210] group-hover:text-[#9E5249] transition-colors mb-1.5">
                      {item.label}
                    </h3>
                    <p className="text-xs text-[#59544E] font-light leading-relaxed mb-3">
                      {item.desc}
                    </p>
                  </div>
                  <span className="inline-flex items-center justify-between text-[11px] font-semibold text-[#141210] group-hover:text-[#9E5249] pt-2 border-t border-[#D9D0C3]/50">
                    <span>{item.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Services We Build For - Complete Descriptive Directory */}
          <div className="border-t border-[#D9D0C3] pt-16 mb-16">
            <div data-reveal="heading" className="max-w-3xl mb-8">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#9E5249] font-bold">
                Full Service &amp; Niche Directory
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-[#141210] font-normal mt-2 mb-3">
                Services We Build For
              </h2>
              <p className="text-xs md:text-sm text-[#59544E] font-light leading-relaxed">
                Explore dedicated web design and local search solutions structured around how each US trade books estimates, dispatch calls, and seasonal projects.
              </p>
            </div>

            <div
              data-reveal="stagger-group"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
            >
              {[
                { label: 'Web design for junk removal companies', to: '/junk-removal-website-design' },
                { label: 'SEO for junk removal companies', to: '/junk-removal-seo' },
                { label: 'Excavation company website design', to: '/excavation-company-website-design' },
                { label: 'Contractor website design', to: '/contractor-website-design' },
                { label: 'General contractor website design', to: '/general-contractor-website-design' },
                { label: 'Home services website design', to: '/home-services-website-design' },
                { label: 'Roofing website design', to: '/roofing-website-design' },
                { label: 'Plumbing & HVAC website design', to: '/plumbing-hvac-website-design' },
                { label: 'Electrical contractor website design', to: '/electrical-contractor-website-design' },
                { label: 'Septic contractor website design', to: '/septic-contractor-website-design' },
                { label: 'Land clearing website design', to: '/land-clearing-website-design' },
                { label: 'Fence company website design', to: '/fence-company-website-design' },
                { label: 'Landscaping website design', to: '/landscaping-website-design' },
                { label: 'Mobile detailing website design', to: '/mobile-detailing-website-design' },
                { label: 'Website redesign for service businesses', to: '/website-redesign' },
              ].map((service) => (
                <Link
                  key={service.to}
                  to={service.to}
                  data-reveal-item
                  className="card-editorial px-4 py-3.5 bg-[#F5EDE2] rounded-sm border border-[#D9D0C3] hover:border-[#9E5249] group flex items-center justify-between gap-2"
                >
                  <span className="text-xs font-medium text-[#141210] group-hover:text-[#9E5249] transition-colors">
                    {service.label}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#827C75] group-hover:text-[#9E5249] group-hover:translate-x-1 transition-all shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          {/* 6 Required H2s with 1-2 sentences of real copy each */}
          <div className="border-t border-[#D9D0C3] pt-16">
            <div data-reveal="heading" className="max-w-3xl mb-12">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#9E5249] font-bold">
                Comprehensive Core Services
              </span>
              <p className="text-xs md:text-sm text-[#59544E] font-light mt-1">
                Every service we offer is purposefully tailored for blue-collar businesses across the United States.
              </p>
            </div>

            <div
              data-reveal="stagger-group"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <div data-reveal-item className="card-editorial p-6 bg-[#F5EDE2] rounded-sm border border-[#D9D0C3]/70 hover:border-[#9E5249]/60">
                <h2 className="font-serif text-xl text-[#141210] mb-2 font-normal">
                  Contractor Website Design
                </h2>
                <p className="text-xs md:text-sm text-[#59544E] font-light leading-relaxed">
                  We engineer custom, lead-generating websites for general contractors, roofers, remodelers, and specialty trade builders. Every layout commands trust and positions your business to win high-ticket bids.
                </p>
              </div>

              <div data-reveal-item className="card-editorial p-6 bg-[#F5EDE2] rounded-sm border border-[#D9D0C3]/70 hover:border-[#9E5249]/60">
                <h2 className="font-serif text-xl text-[#141210] mb-2 font-normal">
                  Home Services Website Design
                </h2>
                <p className="text-xs md:text-sm text-[#59544E] font-light leading-relaxed">
                  Mobile-optimized websites designed specifically for residential plumbers, HVAC technicians, electricians, and landscapers. We build frictionless intake funnels that turn searchers into scheduled service calls.
                </p>
              </div>

              <div data-reveal-item className="card-editorial p-6 bg-[#F5EDE2] rounded-sm border border-[#D9D0C3]/70 hover:border-[#9E5249]/60">
                <h2 className="font-serif text-xl text-[#141210] mb-2 font-normal">
                  Junk Removal Website Design
                </h2>
                <p className="text-xs md:text-sm text-[#59544E] font-light leading-relaxed">
                  Conversion-focused websites for junk hauling companies featuring smartphone photo-estimate uploads and instant truck dispatch scheduling. Built to maximize route density and revenue per truckload.
                </p>
              </div>

              <div data-reveal-item className="card-editorial p-6 bg-[#F5EDE2] rounded-sm border border-[#D9D0C3]/70 hover:border-[#9E5249]/60">
                <h2 className="font-serif text-xl text-[#141210] mb-2 font-normal">
                  Local Service Business Website Development
                </h2>
                <p className="text-xs md:text-sm text-[#59544E] font-light leading-relaxed">
                  Fast, custom-coded web development built without bulky CMS templates or vulnerable plugins. You receive 100% source code ownership and reliable cloud hosting. Optional monthly plans, no lock-in on one-time builds.
                </p>
              </div>

              <div data-reveal-item className="card-editorial p-6 bg-[#F5EDE2] rounded-sm border border-[#D9D0C3]/70 hover:border-[#9E5249]/60">
                <h2 className="font-serif text-xl text-[#141210] mb-2 font-normal">
                  Website Redesign and Optimization
                </h2>
                <p className="text-xs md:text-sm text-[#59544E] font-light leading-relaxed">
                  Upgrade your outdated, sluggish website into an ultra-fast modern platform with passing Core Web Vitals. We execute meticulous 301 redirects and technical migrations that preserve your hard-earned search rankings.
                </p>
              </div>

              <div data-reveal-item className="card-editorial p-6 bg-[#F5EDE2] rounded-sm border border-[#D9D0C3]/70 hover:border-[#9E5249]/60">
                <h2 className="font-serif text-xl text-[#141210] mb-2 font-normal">
                  Local SEO and Google Business Profile Support
                </h2>
                <p className="text-xs md:text-sm text-[#59544E] font-light leading-relaxed">
                  Dominate Google Maps and local search results across your target service counties and suburbs. We optimize profile categories, implement localized schema, and structure multi-county landing hubs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CAPABILITIES OVERVIEW */}
      <section className="w-full py-20 px-6 md:px-12 lg:px-16 bg-[#F5EDE2] border-b border-[#D9D0C3]/60">
        <div className="max-w-7xl mx-auto">
          <div
            data-reveal="heading"
            className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
          >
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#9E5249] font-bold">
                Capabilities &amp; Specialization
              </span>
              <h2 className="font-serif text-3xl md:text-5xl text-[#141210] font-normal mt-2">
                Engineered for High-Ticket Trade Contractors
              </h2>
            </div>
            <p className="text-xs md:text-sm text-[#59544E] max-w-md font-light leading-relaxed">
              We specialize exclusively in contractors and home service businesses where a single customer contract is valued from $5,000 to $100,000+.
            </p>
          </div>

          <div
            data-reveal="stagger-group"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {/* Card 1 */}
            <div data-reveal-item className="card-editorial p-8 bg-[#FAF6F0] rounded-sm border border-[#D9D0C3] hover:border-[#9E5249]/60 hover:shadow-md">
              <Compass className="w-6 h-6 text-[#B89255] mb-4" />
              <h3 className="font-serif text-xl text-[#141210] mb-2">Bespoke Trade Positioning</h3>
              <p className="text-xs md:text-sm text-[#59544E] leading-relaxed font-light">
                Escape interchangeable contractor templates. We position your firm as the regional authority, commanding premium rates from discerning homeowners and commercial buyers.
              </p>
            </div>

            {/* Card 2 */}
            <div data-reveal-item className="card-editorial p-8 bg-[#FAF6F0] rounded-sm border border-[#D9D0C3] hover:border-[#9E5249]/60 hover:shadow-md">
              <Zap className="w-6 h-6 text-[#B89255] mb-4" />
              <h3 className="font-serif text-xl text-[#141210] mb-2">Interactive Intake Funnels</h3>
              <p className="text-xs md:text-sm text-[#59544E] leading-relaxed font-light">
                Custom visual price calculators, volume estimators, and multi-step dispatch intakes that prompt qualified prospects to call and book without hesitation.
              </p>
            </div>

            {/* Card 3 */}
            <div data-reveal-item className="card-editorial p-8 bg-[#FAF6F0] rounded-sm border border-[#D9D0C3] hover:border-[#9E5249]/60 hover:shadow-md">
              <Layers className="w-6 h-6 text-[#B89255] mb-4" />
              <h3 className="font-serif text-xl text-[#141210] mb-2">County Geo SEO Architecture</h3>
              <p className="text-xs md:text-sm text-[#59544E] leading-relaxed font-light">
                Structured localized hub pages engineered to capture high-intent searches in affluent adjacent suburbs and target commercial postal codes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CINEMATIC PORTFOLIO PREVIEW */}
      <section className="w-full py-20 px-6 md:px-12 lg:px-16 bg-[#FAF6F0] border-b border-[#D9D0C3]/60">
        <div className="max-w-7xl mx-auto">
          <div
            data-reveal="heading"
            className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
          >
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#9E5249] font-bold">
                Cinematic Portfolio Archive
              </span>
              <h2 className="font-serif text-3xl md:text-5xl text-[#141210] font-normal mt-2">
                Five Contractor Website Concepts
              </h2>
            </div>
            <Link
              to="/our-work"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9E5249] hover:text-[#141210] transition-colors group cursor-pointer"
            >
              <span>Launch Cinematic Presentation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>

          {/* 5 Project Preview Row Cards */}
          <div
            data-reveal="stagger-group"
            className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8"
          >
            {portfolioHighlights.map((proj) => (
              <Link
                key={proj.number}
                to="/our-work"
                data-reveal-item
                className="card-editorial p-6 bg-[#F5EDE2] rounded-sm border border-[#D9D0C3] hover:border-[#9E5249] hover:shadow-md group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-2">
                    <span className="font-mono text-xs text-[#9E5249] font-bold">
                      {proj.number}
                    </span>
                    <span className="text-[9px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-xs bg-[#FAF6F0] text-[#9E5249] border border-[#D9D0C3]">
                      Concept Project
                    </span>
                  </div>
                  <h3 className="font-serif text-lg text-[#141210] group-hover:text-[#9E5249] transition-colors leading-tight mb-1">
                    {proj.title}
                  </h3>
                  <span className="text-[10px] uppercase tracking-wider text-[#827C75] block mb-3">
                    {proj.trade}
                  </span>
                  <p className="text-xs text-[#59544E] font-light leading-relaxed">
                    {proj.highlight}
                  </p>
                </div>
                <div className="mt-6 pt-3 border-t border-[#D9D0C3]/60 flex items-center justify-between text-[11px] font-semibold text-[#141210] group-hover:text-[#9E5249]">
                  <span>Inspect</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </Link>
            ))}
          </div>

          {/* 3x2 Recent Work / Trade Photography Grid */}
          <div className="mt-12 mb-10 pt-10 border-t border-[#D9D0C3]/70">
            <div data-reveal="heading" className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#9E5249] font-bold">
                  Recent Work Gallery
                </span>
                <h3 className="font-serif text-2xl md:text-3xl text-[#141210] font-normal mt-1.5">
                  Field &amp; Trade Showcase Across Six Specialties
                </h3>
              </div>
              <Link
                to="/our-work"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9E5249] hover:text-[#141210] transition-colors group"
              >
                <span>View Full Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>

            <div
              data-reveal="stagger-group"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {GALLERY_IMAGES.map((item) => (
                <Link
                  key={item.id}
                  to="/our-work"
                  data-reveal-item
                  className="card-editorial p-3 bg-[#F5EDE2] rounded-sm border border-[#D9D0C3] hover:border-[#9E5249] hover:shadow-md group block"
                >
                  <EditorialImage
                    image={item}
                    aspectClass="aspect-[4/3]"
                    roundedClass="rounded-sm"
                    hoverZoom
                  />
                  <div className="pt-3 px-1 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase tracking-wider text-[#9E5249] font-semibold block truncate">
                        {item.category}
                      </span>
                      <span className="font-serif text-base text-[#141210] group-hover:text-[#9E5249] transition-colors block truncate">
                        {item.title}
                      </span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#827C75] group-hover:text-[#9E5249] group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Cinematic Feature Callout Banner */}
          <div
            data-reveal="fade"
            className="p-8 md:p-10 bg-[#141210] text-[#FAF6F0] rounded-sm flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl"
          >
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#B89255] font-bold">
                Interactive Showcase
              </span>
              <h3 className="font-serif text-2xl md:text-3xl text-white font-normal">
                Experience the Frame-by-Frame Scroll Presentation
              </h3>
              <p className="text-xs md:text-sm text-[#D9D0C3] font-light max-w-xl">
                Explore our full scroll-controlled sequence showcasing all five responsive contractor websites in realistic 3D perspective.
              </p>
            </div>
            <MagneticWrap className="shrink-0">
              <Link
                to="/our-work"
                className="btn-editorial px-6 py-3.5 bg-[#FAF6F0] text-[#141210] hover:bg-white text-xs font-semibold uppercase tracking-[0.2em] rounded-sm shrink-0 group flex items-center gap-2 cursor-pointer"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </MagneticWrap>
          </div>
        </div>
      </section>

      {/* 4. PROCESS & METHODOLOGY */}
      <section className="w-full py-20 px-6 md:px-12 lg:px-16 bg-[#F5EDE2] border-b border-[#D9D0C3]/60">
        <div className="max-w-7xl mx-auto">
          <div data-reveal="heading" className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#9E5249] font-bold">
              Archival Methodology
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-[#141210] font-normal mt-2 mb-4">
              How We Build Your Digital Advantage
            </h2>
            <p className="text-xs md:text-sm text-[#59544E] font-light leading-relaxed">
              Every project is personally directed by our principal team, operating with architectural rigor and transparent milestones. No retainer required on website builds.
            </p>
          </div>

          <div
            data-reveal="stagger-group"
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {processSteps.map((step) => (
              <div
                key={step.num}
                data-reveal-item
                className="card-editorial p-8 bg-[#FAF6F0] rounded-sm border border-[#D9D0C3] hover:border-[#9E5249]/60 hover:shadow-md relative flex flex-col justify-between"
              >
                <div>
                  <span className="font-serif text-3xl text-[#9E5249] block mb-3 font-normal">
                    {step.num}
                  </span>
                  <h3 className="font-serif text-xl text-[#141210] mb-2">{step.title}</h3>
                  <p className="text-xs md:text-sm text-[#59544E] font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#D9D0C3]/50 flex items-center gap-2 text-[10px] uppercase tracking-wider text-[#827C75]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B89255]" />
                  <span>Defined Deliverable</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CLIENT FEEDBACK & TESTIMONIALS */}
      <TestimonialsSection />

      {/* 6. COMPLIMENTARY WEBSITE DIAGNOSTIC */}
      <WebsiteCheckForm onAuditGenerated={onAuditGenerated} />

      {/* 7. FINAL DIRECT CALL TO ACTION */}
      <section className="relative overflow-hidden w-full py-20 px-6 md:px-12 lg:px-16 bg-[#141210] text-[#FAF6F0] text-center">
        <CtaBannerBackground />
        <div data-reveal="heading" className="relative z-10 max-w-3xl mx-auto space-y-6">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#B89255] font-bold">
            Initiate Project
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-white leading-tight">
            Ready for a website that commands higher-value bids?
          </h2>
          <p className="text-xs sm:text-sm text-[#D9D0C3] font-light leading-relaxed max-w-xl mx-auto">
            We accept a limited number of commissions each quarter to preserve client attention and architectural craft. Explore transparent packages or start a conversation.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticWrap className="w-full sm:w-auto">
              <Link
                to="/packages"
                className="btn-editorial block w-full sm:w-auto px-8 py-3.5 bg-[#FAF6F0] text-[#141210] hover:bg-white text-xs font-semibold uppercase tracking-[0.2em] rounded-sm cursor-pointer"
              >
                View Service Packages
              </Link>
            </MagneticWrap>
            <MagneticWrap className="w-full sm:w-auto">
              <Link
                to="/contact"
                className="btn-editorial block w-full sm:w-auto px-8 py-3.5 bg-transparent border border-[#FAF6F0]/40 text-[#FAF6F0] hover:bg-[#FAF6F0]/10 text-xs font-semibold uppercase tracking-[0.2em] rounded-sm cursor-pointer"
              >
                Direct Inquiry
              </Link>
            </MagneticWrap>
          </div>
        </div>
      </section>
    </>
  );
};
