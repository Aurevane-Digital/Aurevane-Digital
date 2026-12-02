import React from 'react';
import { TESTIMONIAL_AVATARS, SiteImage } from '../data/images';
import { EditorialImage } from './EditorialImage';

interface TestimonialItem {
  id: string;
  quote: string;
  authorLabel: string;
  trade: string;
  avatar: SiteImage;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'roofing-partner',
    quote:
      'Seeing the homepage mockup before paying anything made the decision easy. Our mobile inspection form and shingle comparison layout look sharp on phones and route leads straight to our team.',
    authorLabel: 'Partner Review Slot',
    trade: 'Residential Roofing & Exterior Restoration',
    avatar: TESTIMONIAL_AVATARS[0],
  },
  {
    id: 'junk-removal-partner',
    quote:
      'Customers can upload pile photos directly from their phone and see truck-load sizes right away. Having full ownership of our website and clean service-area pages gives us room to scale.',
    authorLabel: 'Partner Review Slot',
    trade: 'Junk Removal & Hauling Fleet',
    avatar: TESTIMONIAL_AVATARS[1],
  },
  {
    id: 'excavation-partner',
    quote:
      'Everything was planned and built directly with clear milestones. Commercial general contractors can check our equipment scope, licensing, and bid intake in seconds without wading through clutter.',
    authorLabel: 'Partner Review Slot',
    trade: 'Heavy Civil Excavation & Site Prep',
    avatar: TESTIMONIAL_AVATARS[2],
  },
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="w-full py-20 px-6 md:px-12 lg:px-16 bg-[#FAF6F0] border-b border-[#D9D0C3]/60">
      <div className="max-w-7xl mx-auto">
        <div data-reveal="heading" className="max-w-2xl mb-14">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#9E5249] font-bold">
            Client Feedback
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#141210] font-normal mt-2 mb-3">
            Built Around Trade Workflows
          </h2>
          <p className="text-xs md:text-sm text-[#59544E] font-light leading-relaxed">
            Every build prioritizes fast smartphone load speed, clear service credentials, and frictionless quote requests.
          </p>
        </div>

        <div
          data-reveal="stagger-group"
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              data-reveal-item
              className="card-editorial p-8 bg-[#F5EDE2] rounded-sm border border-[#D9D0C3] hover:border-[#9E5249]/60 hover:shadow-md flex flex-col justify-between gap-6"
            >
              <blockquote className="font-serif italic text-base md:text-lg text-[#141210] leading-relaxed font-normal">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <div className="pt-5 border-t border-[#D9D0C3]/70 flex items-center gap-4">
                <EditorialImage
                  image={item.avatar}
                  aspectClass="aspect-square"
                  roundedClass="rounded-full"
                  className="w-14 h-14 shrink-0 border border-[#D9D0C3]"
                />
                <div className="min-w-0">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#141210]">
                    {item.authorLabel}
                  </div>
                  <div className="text-xs text-[#9E5249] font-medium mt-0.5 leading-snug">
                    {item.trade}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
