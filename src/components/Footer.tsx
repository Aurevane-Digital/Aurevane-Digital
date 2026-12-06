import React from 'react';
import { Link } from 'react-router-dom';

interface FooterProps {
  onOpenPrivacyModal?: () => void;
  onOpenTermsModal?: () => void;
}

export const Footer: React.FC<FooterProps> = () => {
  return (
    <footer className="w-full bg-[#F5EDE2] border-t border-[#D9D0C3]/80">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-16">
        <h2 className="sr-only">Site Footer</h2>
        <div data-reveal="fade" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          {/* Logo & Mission Column */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <Link to="/" className="h-16 md:h-20 flex items-center">
              <img
                alt="Aurevane Digital Studio logo"
                width={532}
                height={423}
                loading="lazy"
                className="h-14 md:h-18 w-auto object-contain object-left"
                src="/logo.png"
              />
            </Link>
            <p className="text-xs md:text-sm text-[#59544E] max-w-sm leading-relaxed font-light">
              High-converting website design for contractors and luxury trades. Built with minimal aesthetics, architectural rigor, and precision code.
            </p>
            <div data-reveal="line" className="w-10 h-px bg-[#B89255]/60 my-1" />
            <span className="text-[10px] uppercase tracking-widest text-[#9E5249] font-semibold">
              Archival Digital Atelier
            </span>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="text-[11px] uppercase tracking-widest text-[#141210] font-bold mb-1">
              Navigation
            </h3>
            <nav aria-label="Footer" className="flex flex-col gap-2.5 text-xs text-[#59544E] font-medium">
              <Link
                to="/"
                className="text-left hover:text-[#141210] transition-colors cursor-pointer"
              >
                Home
              </Link>
              <Link
                to="/industries"
                className="text-left hover:text-[#141210] transition-colors cursor-pointer"
              >
                Industries
              </Link>
              <Link
                to="/about"
                className="text-left hover:text-[#141210] transition-colors cursor-pointer"
              >
                About Aurevane
              </Link>
              <Link
                to="/our-work"
                className="text-left hover:text-[#141210] transition-colors cursor-pointer"
              >
                Our Work
              </Link>
              <Link
                to="/packages"
                className="text-left hover:text-[#141210] transition-colors cursor-pointer"
              >
                Packages
              </Link>
              <Link
                to="/blog"
                className="text-left hover:text-[#141210] transition-colors cursor-pointer"
              >
                Blog
              </Link>
              <Link
                to="/contact"
                className="text-left hover:text-[#141210] transition-colors cursor-pointer"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Industries Column */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <div>
              <h3 className="text-[11px] uppercase tracking-widest text-[#141210] font-bold mb-2">
                Industries
              </h3>
              <nav aria-label="Services by trade" className="flex flex-col gap-2 text-xs text-[#59544E] font-medium">
                <Link
                  to="/junk-removal-website-design"
                  className="text-left hover:text-[#141210] transition-colors cursor-pointer"
                >
                  Junk Removal
                </Link>
                <Link
                  to="/excavation-company-website-design"
                  className="text-left hover:text-[#141210] transition-colors cursor-pointer"
                >
                  Excavation
                </Link>
                <Link
                  to="/septic-contractor-website-design"
                  className="text-left hover:text-[#141210] transition-colors cursor-pointer"
                >
                  Septic Contractors
                </Link>
                <Link
                  to="/land-clearing-website-design"
                  className="text-left hover:text-[#141210] transition-colors cursor-pointer"
                >
                  Land Clearing
                </Link>
                <Link
                  to="/fence-company-website-design"
                  className="text-left hover:text-[#141210] transition-colors cursor-pointer"
                >
                  Fence Companies
                </Link>
                <Link
                  to="/electrical-contractor-website-design"
                  className="text-left hover:text-[#141210] transition-colors cursor-pointer"
                >
                  Electrical Contractor
                </Link>
                <Link
                  to="/general-contractor-website-design"
                  className="text-left hover:text-[#141210] transition-colors cursor-pointer"
                >
                  General Contractor
                </Link>
                <Link
                  to="/roofing-website-design"
                  className="text-left hover:text-[#141210] transition-colors cursor-pointer"
                >
                  Roofing
                </Link>
                <Link
                  to="/plumbing-hvac-website-design"
                  className="text-left hover:text-[#141210] transition-colors cursor-pointer"
                >
                  Plumbing &amp; HVAC
                </Link>
                <Link
                  to="/landscaping-website-design"
                  className="text-left hover:text-[#141210] transition-colors cursor-pointer"
                >
                  Landscaping
                </Link>
                <Link
                  to="/mobile-detailing-website-design"
                  className="text-left hover:text-[#141210] transition-colors cursor-pointer"
                >
                  Mobile Detailing
                </Link>
                <Link
                  to="/home-services-website-design"
                  className="text-left hover:text-[#141210] transition-colors cursor-pointer"
                >
                  Home Services
                </Link>
              </nav>
            </div>

            <div>
              <h3 className="text-[11px] uppercase tracking-widest text-[#141210] font-bold mb-2">
                Services
              </h3>
              <nav aria-label="Core services" className="flex flex-col gap-2 text-xs text-[#59544E] font-medium">
                <Link
                  to="/contractor-website-design"
                  className="text-left hover:text-[#141210] transition-colors cursor-pointer"
                >
                  Contractor Website Design
                </Link>
                <Link
                  to="/junk-removal-seo"
                  className="text-left hover:text-[#141210] transition-colors cursor-pointer"
                >
                  Junk Removal SEO
                </Link>
                <Link
                  to="/website-redesign"
                  className="text-left hover:text-[#141210] transition-colors cursor-pointer"
                >
                  Website Redesign
                </Link>
              </nav>
            </div>
          </div>

          {/* Practice & Focus */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="text-[11px] uppercase tracking-widest text-[#141210] font-bold mb-1">
              Practice &amp; Focus
            </h3>
            <div className="flex flex-col gap-2 text-xs text-[#59544E]">
              <span className="font-semibold text-[#141210]">Aurevane Digital</span>
              <span>Service Area: United States</span>
              <span>Contractor Website Design &amp; High-Ticket Trades</span>
              <span>Roofing, Electrical, Junk Removal &amp; Excavation</span>
              <span>Fence &amp; Landscaping Company Web Systems</span>
              <Link
                to="/contact"
                className="pt-2 text-[11px] font-semibold text-[#9E5249] hover:underline uppercase tracking-wider"
              >
                Contact Aurevane Digital
              </Link>
              <a
                href="mailto:aurevanedigital@gmail.com"
                className="text-[11px] font-mono text-[#59544E] hover:text-[#9E5249] transition-colors"
              >
                aurevanedigital@gmail.com
              </a>
              <a
                href="https://www.instagram.com/aurevanedigital/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-[#59544E] hover:text-[#141210] transition-colors underline-offset-4 hover:underline"
              >
                Instagram: Aurevane Digital
              </a>
            </div>
          </div>
        </div>

        {/* Legal & Copyright Row */}
        <div className="border-t border-[#D9D0C3]/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-widest text-[#59544E]">
          <div className="text-center sm:text-left space-y-1">
            <p>© 2026 Aurevane Digital. Serving Contractors Across the United States.</p>
            <p className="normal-case tracking-normal text-[11px] text-[#59544E]">
              Aurevane Digital •{' '}
              <a
                href="mailto:aurevanedigital@gmail.com"
                className="hover:text-[#141210] underline underline-offset-4 transition-colors"
              >
                aurevanedigital@gmail.com
              </a>
            </p>
          </div>
          <div className="flex items-center gap-6">
            <Link
              to="/privacy"
              className="hover:text-[#141210] transition-colors cursor-pointer"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="hover:text-[#141210] transition-colors cursor-pointer"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
