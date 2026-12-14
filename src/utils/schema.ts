import { SUBSCRIPTION_PLANS } from '../data/packages';

export interface ServiceSchemaFaq {
  q: string;
  a: string;
}

const SITE_URL = 'https://aurevanedigital.vercel.app/';
const ORG_NODE_ID = 'https://aurevanedigital.vercel.app/#organization';
const PRO_SERVICE_NODE_ID = 'https://aurevanedigital.vercel.app/#professionalservice';
const WEBSITE_NODE_ID = 'https://aurevanedigital.vercel.app/#website';

const essentialPlan =
  SUBSCRIPTION_PLANS.find((p) => p.id === 'essential') || SUBSCRIPTION_PLANS[0];
const growthPlan =
  SUBSCRIPTION_PLANS.find((p) => p.id === 'growth') || SUBSCRIPTION_PLANS[1];

const LOGO_IMAGE_OBJECT = {
  '@type': 'ImageObject',
  url: 'https://aurevanedigital.vercel.app/logo-512.png',
  width: 512,
  height: 512,
};

const OG_IMAGE_OBJECT = {
  '@type': 'ImageObject',
  url: 'https://aurevanedigital.vercel.app/og-image.png',
  width: 1200,
  height: 630,
};

const AREA_SERVED_US = {
  '@type': 'Country',
  name: 'United States',
};

const SUBSCRIPTION_OFFERS = [essentialPlan, growthPlan].map((plan) => ({
  '@type': 'Offer',
  name: `${plan.name} Managed Website Subscription`,
  description: `${plan.positioning} 3-month minimum. First month split 50% to start and 50% before launch.`,
  price: String(plan.price),
  priceCurrency: 'USD',
  availability: 'https://schema.org/InStock',
  url: 'https://aurevanedigital.vercel.app/packages',
  priceSpecification: {
    '@type': 'UnitPriceSpecification',
    price: String(plan.price),
    priceCurrency: 'USD',
    billingDuration: 1,
    unitCode: 'MON',
    description:
      'Billed monthly with a 3-month minimum commitment. First month is split 50% to start and 50% before launch.',
  },
}));

const SERVICE_PROVIDER = {
  '@type': 'Organization',
  '@id': ORG_NODE_ID,
  name: 'Aurevane Digital',
  url: SITE_URL,
  logo: LOGO_IMAGE_OBJECT,
};

const ARTICLE_AUTHOR = {
  '@type': 'Organization',
  '@id': ORG_NODE_ID,
  name: 'Aurevane Digital',
  url: SITE_URL,
};

const ARTICLE_PUBLISHER = {
  '@type': 'Organization',
  '@id': ORG_NODE_ID,
  name: 'Aurevane Digital',
  url: SITE_URL,
  logo: LOGO_IMAGE_OBJECT,
};

const ORGANIZATION_NODE = {
  '@type': 'Organization',
  '@id': ORG_NODE_ID,
  name: 'Aurevane Digital',
  url: SITE_URL,
  logo: LOGO_IMAGE_OBJECT,
  image: OG_IMAGE_OBJECT,
  description:
    'Aurevane Digital builds and manages custom websites and local SEO for contractors, home-service businesses, and junk removal fleets across the United States.',
  email: 'aurevanedigital@gmail.com',
  areaServed: AREA_SERVED_US,
  knowsAbout: [
    'Website design for contractors',
    'Website design for junk removal companies',
    'Local SEO for service businesses',
    'Structured data and schema markup',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: 'aurevanedigital@gmail.com',
    areaServed: 'US',
    availableLanguage: 'English',
  },
};

const PROFESSIONAL_SERVICE_NODE = {
  '@type': 'ProfessionalService',
  '@id': PRO_SERVICE_NODE_ID,
  name: 'Aurevane Digital',
  url: SITE_URL,
  description:
    'Managed website subscriptions and local SEO for contractors, home-service businesses, and junk removal fleets across the United States.',
  image: OG_IMAGE_OBJECT,
  logo: LOGO_IMAGE_OBJECT,
  email: 'aurevanedigital@gmail.com',
  priceRange: '$297-$497/mo',
  areaServed: AREA_SERVED_US,
  makesOffer: SUBSCRIPTION_OFFERS.map((offer) => ({
    ...offer,
    itemOffered: {
      '@type': 'Service',
      name: 'Managed website subscriptions and local SEO for contractors and home-service businesses',
      serviceType: 'Managed website subscriptions and local SEO',
      areaServed: AREA_SERVED_US,
    },
  })),
};

const WEBSITE_NODE = {
  '@type': 'WebSite',
  '@id': WEBSITE_NODE_ID,
  name: 'Aurevane Digital',
  url: SITE_URL,
  publisher: {
    '@id': ORG_NODE_ID,
  },
};

export interface ServiceSchemaParams {
  path: string;
  name: string;
  description: string;
  serviceType: string | string[];
  faqs?: ServiceSchemaFaq[];
}

/**
 * Builds a single schema.org @graph JSON-LD object for service landing pages:
 * - Service node
 * - BreadcrumbList: Home > Services > <Page>
 */
export function buildServiceSchema({
  path,
  name,
  description,
  serviceType,
}: ServiceSchemaParams): Record<string, unknown> {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const pageUrl = `https://aurevanedigital.vercel.app${normalizedPath}`;
  const primaryServiceType = Array.isArray(serviceType) ? serviceType[0] : serviceType;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name,
        description,
        url: pageUrl,
        image: OG_IMAGE_OBJECT,
        provider: SERVICE_PROVIDER,
        areaServed: AREA_SERVED_US,
        serviceType: primaryServiceType,
        offers: SUBSCRIPTION_OFFERS,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: 'https://aurevanedigital.vercel.app/industries',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export interface ArticleSchemaParams {
  slug: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  faqs?: ServiceSchemaFaq[];
}

/**
 * Builds a single schema.org @graph JSON-LD object for blog articles:
 * - Article node
 * - BreadcrumbList: Home > Blog > <Post>
 */
export function buildArticleSchema({
  slug,
  headline,
  description,
  datePublished,
  dateModified = datePublished,
  faqs,
}: ArticleSchemaParams): Record<string, unknown> {
  const pageUrl = `https://aurevanedigital.vercel.app/blog/${slug}`;

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'Article',
      '@id': `${pageUrl}#article`,
      headline,
      description,
      url: pageUrl,
      datePublished,
      dateModified,
      inLanguage: 'en-US',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': pageUrl,
      },
      image: OG_IMAGE_OBJECT,
      author: ARTICLE_AUTHOR,
      publisher: ARTICLE_PUBLISHER,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: SITE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Blog',
          item: 'https://aurevanedigital.vercel.app/blog',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: headline,
          item: pageUrl,
        },
      ],
    },
  ];

  if (faqs && faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export interface NicheIndustrySchemaParams {
  path: string;
  tradeName: string;
  serviceName: string;
  description: string;
  serviceType: string;
  faqs?: ServiceSchemaFaq[];
}

/**
 * Builds a single schema.org @graph JSON-LD object for niche industry landing pages:
 * - Service node
 * - BreadcrumbList: Home > Industries > <Trade>
 */
export function buildNicheIndustrySchema({
  path,
  tradeName,
  serviceName,
  description,
  serviceType,
}: NicheIndustrySchemaParams): Record<string, unknown> {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const pageUrl = `https://aurevanedigital.vercel.app${normalizedPath}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: serviceName,
        description,
        url: pageUrl,
        image: OG_IMAGE_OBJECT,
        provider: SERVICE_PROVIDER,
        serviceType,
        areaServed: AREA_SERVED_US,
        offers: SUBSCRIPTION_OFFERS,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Industries',
            item: 'https://aurevanedigital.vercel.app/industries',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: tradeName,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export function buildIndustriesHubSchema(): Record<string, unknown> {
  const pageUrl = 'https://aurevanedigital.vercel.app/industries';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#collection`,
        name: 'Trade Web Design Industries | Aurevane Digital',
        url: pageUrl,
        description:
          'Custom website design for excavation, junk removal, septic, land clearing, fence, mobile detailing, electrical, and roofing contractors.',
        isPartOf: {
          '@id': WEBSITE_NODE_ID,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Industries',
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export interface WebPageSchemaParams {
  path: string;
  name: string;
  description: string;
  pageType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
  breadcrumbLabel: string;
}

export function buildWebPageSchema({
  path,
  name,
  description,
  pageType = 'WebPage',
  breadcrumbLabel,
}: WebPageSchemaParams): Record<string, unknown> {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const pageUrl = `https://aurevanedigital.vercel.app${normalizedPath}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': pageType,
        '@id': `${pageUrl}#webpage`,
        name,
        description,
        url: pageUrl,
        inLanguage: 'en-US',
        isPartOf: {
          '@id': WEBSITE_NODE_ID,
        },
        primaryImageOfPage: OG_IMAGE_OBJECT,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: breadcrumbLabel,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

/**
 * Homepage-only schema graph including Organization, ProfessionalService, WebSite, and Service.
 */
export function buildHomeSchema(description: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ORGANIZATION_NODE,
      PROFESSIONAL_SERVICE_NODE,
      WEBSITE_NODE,
      {
        '@type': 'Service',
        '@id': `${SITE_URL}#service`,
        name: 'Managed Website Subscriptions for Contractors and Home Service Businesses',
        description,
        url: SITE_URL,
        image: OG_IMAGE_OBJECT,
        provider: SERVICE_PROVIDER,
        areaServed: AREA_SERVED_US,
        serviceType: 'Managed website subscriptions and local SEO for service businesses',
        offers: SUBSCRIPTION_OFFERS,
      },
    ],
  };
}

export function buildPackagesSchema(
  description: string,
  faqs?: ServiceSchemaFaq[]
): Record<string, unknown> {
  const pageUrl = 'https://aurevanedigital.vercel.app/packages';

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: 'Managed Website Subscriptions & Pricing',
      description,
      url: pageUrl,
      image: OG_IMAGE_OBJECT,
      provider: SERVICE_PROVIDER,
      areaServed: AREA_SERVED_US,
      serviceType: 'Managed website subscriptions and local SEO for contractors and home service businesses',
      offers: SUBSCRIPTION_OFFERS,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: SITE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Packages',
          item: pageUrl,
        },
      ],
    },
  ];

  if (faqs && faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
