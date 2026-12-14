import { SubscriptionPlan } from '../types';

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'essential',
    name: 'Essential',
    price: 297,
    priceLabel: '$297',
    period: '/month',
    positioning:
      'Everything a contractor or home-service business needs to look credible online and turn local visitors into calls and quote requests.',
    features: [
      'Custom website up to 5 pages',
      'Professional website copywriting',
      'Hosting and SSL',
      'Domain connection',
      'Mobile-responsive design',
      'Contact and quote request forms',
      'Click-to-call functionality',
      'Basic on-page SEO',
      'Google Analytics and Search Console setup',
      'Website maintenance and security',
      '5 small website edits per month (up to 30 minutes each)',
      'Monthly performance report',
    ],
    ctaLabel: 'Choose Essential',
    featured: false,
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 497,
    priceLabel: '$497',
    period: '/month',
    positioning:
      'Built for established contractors and fleets expanding local search visibility, Google Business Profile reach, and qualified quote volume.',
    features: [
      'Custom website up to 10 pages',
      'Full website copywriting and conversion-focused messaging',
      'Google Business Profile optimisation',
      'Ongoing monthly local SEO work',
      'Quote and job intake forms calibrated to your trade',
      'Dedicated location or service-area pages',
      'Monthly content and SEO updates',
      'Call and form conversion tracking',
      'Website maintenance, backups, and security updates',
      '10 small website edits per month (up to 30 minutes each)',
      'Monthly performance and SEO report',
      'Priority email support',
    ],
    ctaLabel: 'Choose Growth',
    featured: true,
  },
  {
    id: 'custom',
    name: 'Custom',
    price: null,
    priceLabel: 'Custom quote',
    period: '',
    positioning:
      'Scoped for multi-location operators, commercial contractors, and larger fleets requiring bespoke functionality or integrations.',
    features: [
      'Multi-location architecture and territory pages',
      'CRM, dispatch, and lead-routing integrations',
      'Custom interactive estimators and scope calculators',
      'Bespoke page count and scoped functionality',
      'Ongoing managed hosting, SEO, and support tailored to scope',
    ],
    ctaLabel: 'Request Custom Quote',
    featured: false,
  },
];

export const SUBSCRIPTION_TERMS = {
  billingSetup: {
    title: 'Billing & First-Month Split',
    summary:
      'Essential ($297/month) and Growth ($497/month) carry a 3-month minimum commitment. Your first month is split 50% to start and 50% before launch, then billed monthly until cancelled.',
  },
  cancellation: {
    title: 'Cancellation & Notice',
    summary:
      'Email aurevanedigital@gmail.com at least 7 days before your next billing date. Cancellation takes effect at the end of the current billing period or the end of the 3-month minimum, whichever is later, with no further charges after it takes effect.',
  },
  rightsScope: {
    title: 'Rights & Managed Scope',
    summary:
      'You keep full rights to your domain, business content, photos, and customer leads. Website code, design templates, and proprietary components stay managed by Aurevane Digital while your subscription is active. Domain registration and paid third-party tools are billed separately.',
  },
  noGuarantees: {
    title: 'Clear Expectations',
    summary:
      'We focus on clean engineering, conversion structure, local SEO deliverables, and monthly reporting. We do not make promises regarding specific Google rankings or a fixed volume of leads.',
  },
};

export const SUBSCRIPTION_SUMMARY =
  'Managed website subscriptions starting at $297/month (Essential) and $497/month (Growth), with a 3-month minimum and a 50% to start, 50% before launch first-month split.';

export interface PlanComparisonRow {
  feature: string;
  essential: boolean | string;
  growth: boolean | string;
}

export const PLAN_COMPARISON: PlanComparisonRow[] = [
  { feature: 'Custom website pages', essential: 'Up to 5 pages', growth: 'Up to 10 pages' },
  {
    feature: 'Website copywriting',
    essential: 'Professional copywriting',
    growth: 'Full copywriting & conversion messaging',
  },
  { feature: 'Hosting and SSL', essential: true, growth: true },
  { feature: 'Domain connection', essential: true, growth: true },
  { feature: 'Mobile-responsive design & click-to-call', essential: true, growth: true },
  {
    feature: 'Contact & quote intake forms',
    essential: 'Contact & quote forms',
    growth: 'Trade-calibrated intake forms',
  },
  { feature: 'SEO foundation & ongoing local SEO', essential: 'Basic on-page SEO', growth: 'Ongoing monthly local SEO' },
  { feature: 'Google Business Profile optimisation', essential: false, growth: true },
  { feature: 'Dedicated location or service-area pages', essential: false, growth: true },
  { feature: 'Monthly content & SEO updates', essential: false, growth: true },
  {
    feature: 'Analytics & conversion tracking',
    essential: 'GA4 & Search Console',
    growth: 'GA4, GSC & call/form tracking',
  },
  {
    feature: 'Website maintenance, security & backups',
    essential: 'Maintenance & security',
    growth: 'Maintenance, backups & security',
  },
  {
    feature: 'Small website edits (up to 30 min each)',
    essential: '5 edits / month',
    growth: '10 edits / month',
  },
  {
    feature: 'Monthly reporting',
    essential: 'Performance report',
    growth: 'Performance & SEO report',
  },
  { feature: 'Priority email support', essential: false, growth: true },
];

export const PACKAGES_FAQS = [
  {
    q: 'What is included in the Essential plan ($297/month)?',
    a: 'Essential is $297/month with a 3-month minimum and includes a custom website up to 5 pages, professional website copywriting, hosting and SSL, domain connection, mobile-responsive design, contact and quote request forms, click-to-call functionality, basic on-page SEO, Google Analytics and Search Console setup, website maintenance and security, 5 small website edits per month (up to 30 minutes each), and a monthly performance report.',
  },
  {
    q: 'What is included in the Growth plan ($497/month)?',
    a: 'Growth is $497/month with a 3-month minimum and builds on Essential with a custom website up to 10 pages, full website copywriting and conversion-focused messaging, Google Business Profile optimisation, ongoing monthly local SEO work, quote and job intake forms calibrated to your trade, dedicated location or service-area pages, monthly content and SEO updates, call and form conversion tracking, maintenance, backups and security updates, 10 small website edits per month (up to 30 minutes each), a monthly performance and SEO report, and priority email support.',
  },
  {
    q: 'How many pages are included in each plan?',
    a: 'Essential includes a custom website up to 5 pages (for example: Home, Services, About, Service Areas, and Contact). Growth expands to up to 10 pages, leaving room for dedicated service pages and location or service-area pages. Larger multi-location sites are scoped under a Custom quote.',
  },
  {
    q: 'Is website copywriting included?',
    a: 'Yes. Essential includes professional website copywriting across your core pages, and Growth includes full website copywriting and conversion-focused messaging tailored to your trade and local service territory.',
  },
  {
    q: 'What does Google Business Profile optimisation cover?',
    a: 'Included in Growth ($497/month), Google Business Profile optimisation aligns your primary and secondary categories, service descriptions, service-area settings, and profile updates with the service and city pages on your website.',
  },
  {
    q: 'How do monthly website edits work?',
    a: 'Essential includes up to 5 small edits per month and Growth includes up to 10 small edits per month (up to 30 minutes each), such as swapping project photos, updating service wording, adjusting hours or phone numbers, or posting new seasonal offers. Larger structural additions outside your plan scope are quoted separately.',
  },
  {
    q: 'Are hosting, SSL, and domain costs included?',
    a: 'Managed hosting, SSL certificates, and connecting your domain are included in both Essential and Growth. Your domain registration remains under your own registrar account and is billed separately by your registrar, as are any paid third-party tools or software subscriptions you choose to use.',
  },
  {
    q: 'How do the 3-month minimum and first-month billing work?',
    a: 'Both Essential and Growth have a 3-month minimum commitment. To get started, the first month is split into two payments: 50% to start work and 50% before launch. After launch, monthly billing continues on your monthly cycle until cancelled. The first 50% is refundable within 7 days only if work has not begun; once work begins, kickoff payments and active monthly periods are non-refundable.',
  },
  {
    q: 'How do I cancel my subscription?',
    a: 'Send an email to aurevanedigital@gmail.com at least 7 days before your next billing date. Your cancellation takes effect at the end of the current billing period or at the end of the 3-month minimum, whichever is later. You will not be billed for any period after cancellation takes effect.',
  },
  {
    q: 'What happens to my domain, content, leads, and website code?',
    a: 'You always retain full rights to your registered domain name, supplied business content, project photos, and customer leads. Website code, design templates, and proprietary components stay managed by Aurevane Digital as part of your active managed subscription.',
  },
  {
    q: 'When should I choose Custom, and do you promise rankings or leads?',
    a: 'Choose Custom if you run multiple locations, need CRM or dispatch integrations, want custom interactive estimators beyond standard scope, or require more than 10 pages. We do not promise specific Google search rankings or a fixed volume of leads—we focus on clean execution, local SEO deliverables, conversion structure, and monthly reporting.',
  },
];
