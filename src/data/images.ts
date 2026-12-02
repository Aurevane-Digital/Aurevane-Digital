export interface SiteImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface GalleryImageItem extends SiteImage {
  id: string;
  title: string;
  category: string;
}

export const BRAND_LOGO: SiteImage = {
  src: '/logo.png',
  alt: 'Aurevane Digital Studio logo',
  width: 532,
  height: 423,
};

export const HERO_IMAGE: SiteImage = {
  src: '/images/hero.jpg',
  alt: 'Residential contractor and crew working on a custom exterior construction project at golden hour',
  width: 1920,
  height: 1080,
};

export const ABOUT_IMAGE: SiteImage = {
  src: '/images/about.jpg',
  alt: 'Aurevane Digital studio founder reviewing custom contractor website architecture in a modern workspace',
  width: 1400,
  height: 1050,
};

export const CTA_BANNER_IMAGE: SiteImage = {
  src: '/images/cta-bg.jpg',
  alt: 'Completed custom residential home exterior and landscape lighting at dusk',
  width: 1920,
  height: 900,
};

export const SERVICE_IMAGES: Record<
  | 'junk-removal'
  | 'excavation'
  | 'electrical'
  | 'general-contracting'
  | 'mobile-detailing'
  | 'home-services',
  SiteImage
> = {
  'junk-removal': {
    src: '/images/service-1.jpg',
    alt: 'Clean commercial junk removal hauling truck parked on a residential driveway',
    width: 1200,
    height: 900,
  },
  excavation: {
    src: '/images/service-2.jpg',
    alt: 'Heavy hydraulic excavator grading soil on a residential construction site',
    width: 1200,
    height: 900,
  },
  electrical: {
    src: '/images/service-3.jpg',
    alt: 'Licensed master electrician inspecting a modern commercial breaker panel',
    width: 1200,
    height: 900,
  },
  'general-contracting': {
    src: '/images/service-4.jpg',
    alt: 'General contractor reviewing blueprints on an active custom home build site',
    width: 1200,
    height: 900,
  },
  'mobile-detailing': {
    src: '/images/service-5.jpg',
    alt: 'Mobile auto detailing specialist polishing a vehicle exterior in a residential driveway',
    width: 1200,
    height: 900,
  },
  'home-services': {
    src: '/images/service-6.jpg',
    alt: 'Uniformed residential HVAC and plumbing technician servicing a modern home unit',
    width: 1200,
    height: 900,
  },
};

export const GALLERY_IMAGES: GalleryImageItem[] = [
  {
    id: 'junk-bolt',
    title: 'Junk Removal Fleet Dispatch',
    category: 'Junk Removal & Hauling',
    src: '/images/gallery-1.jpg',
    alt: 'Junk removal crew loading residential cleanout items into a branded hauling truck',
    width: 1200,
    height: 900,
  },
  {
    id: 'vision-excavation',
    title: 'Civil Earthworks & Grading',
    category: 'Excavation & Site Prep',
    src: '/images/gallery-2.jpg',
    alt: 'Excavator and graded foundation pad prepared for residential construction',
    width: 1200,
    height: 900,
  },
  {
    id: 'james-iron-steel',
    title: 'Structural Steel & Metalwork',
    category: 'Steel & Metal Fabrication',
    src: '/images/gallery-3.jpg',
    alt: 'Structural steel beam framing and architectural ironwork installation on site',
    width: 1200,
    height: 900,
  },
  {
    id: 'action-electrical',
    title: 'Commercial MEP & Switchgear',
    category: 'Electrical Contracting',
    src: '/images/gallery-4.jpg',
    alt: 'Commercial electrical switchgear and precision conduit installation in a facility room',
    width: 1200,
    height: 900,
  },
  {
    id: 'storm-shield',
    title: 'Architectural Roofing System',
    category: 'Roofing & Exterior Restoration',
    src: '/images/gallery-5.jpg',
    alt: 'Newly installed dark architectural shingle and metal seam roof on a residential home',
    width: 1200,
    height: 900,
  },
  {
    id: 'fence-outdoor',
    title: 'Custom Fence & Hardscaping',
    category: 'Fencing & Outdoor Living',
    src: '/images/gallery-6.jpg',
    alt: 'Custom cedar privacy fence and stone paver walkway along a landscaped backyard',
    width: 1200,
    height: 900,
  },
];

export const INDUSTRY_IMAGES: Record<string, SiteImage> = {
  '/excavation-company-website-design': SERVICE_IMAGES.excavation,
  '/junk-removal-website-design': SERVICE_IMAGES['junk-removal'],
  '/septic-contractor-website-design': GALLERY_IMAGES[1],
  '/land-clearing-website-design': GALLERY_IMAGES[1],
  '/fence-company-website-design': GALLERY_IMAGES[5],
  '/mobile-detailing-website-design': SERVICE_IMAGES['mobile-detailing'],
  '/electrical-contractor-website-design': SERVICE_IMAGES.electrical,
  '/roofing-website-design': GALLERY_IMAGES[4],
};

export const TESTIMONIAL_AVATARS: SiteImage[] = [
  {
    src: '/images/avatar-1.jpg',
    alt: 'Headshot of a residential roofing and exterior restoration contractor',
    width: 400,
    height: 400,
  },
  {
    src: '/images/avatar-2.jpg',
    alt: 'Headshot of a local junk removal fleet owner',
    width: 400,
    height: 400,
  },
  {
    src: '/images/avatar-3.jpg',
    alt: 'Headshot of an excavation and site-preparation contractor',
    width: 400,
    height: 400,
  },
];

export const BLOG_IMAGES: Record<string, SiteImage> = {
  'best-website-design-for-junk-removal-companies': {
    src: '/images/blog-1.jpg',
    alt: 'Junk removal crew preparing a clean driveway haul beside a branded dump truck',
    width: 1200,
    height: 800,
  },
  'local-seo-for-junk-removal-companies': {
    src: '/images/blog-2.jpg',
    alt: 'Local service truck parked on a residential street ready for neighborhood dispatch',
    width: 1200,
    height: 800,
  },
  'what-should-a-junk-removal-website-include': {
    src: '/images/blog-3.jpg',
    alt: 'Homeowner photographing garage items on a smartphone for an instant hauling quote',
    width: 1200,
    height: 800,
  },
  'how-much-does-a-junk-removal-website-cost': {
    src: '/images/blog-4.jpg',
    alt: 'Hauling company owner reviewing dispatch schedule and job estimates on a tablet',
    width: 1200,
    height: 800,
  },
  'how-much-does-a-contractor-website-cost': {
    src: '/images/blog-5.jpg',
    alt: 'General contractor reviewing building plans and project estimates on a laptop',
    width: 1200,
    height: 800,
  },
  'emergency-vs-planned-job-website-design-for-contractors': {
    src: '/images/blog-6.jpg',
    alt: 'Home service technician answering an urgent dispatch call beside a stocked service van',
    width: 1200,
    height: 800,
  },
  'why-contractors-need-a-project-gallery': {
    src: '/images/blog-7.jpg',
    alt: 'Completed custom residential home exterior photographed to showcase contractor craftsmanship',
    width: 1200,
    height: 800,
  },
};
