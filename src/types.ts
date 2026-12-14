export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  category: string;
  discipline: 'contractors' | 'commercial' | 'logistics' | 'luxury';
  location: string;
  subdomainType: string;
  description: string;
  image?: string;
  badgeText: string;
  deliverables: string[];
  transformationDetails: {
    challenge: string;
    solution: string;
    impact: string;
  };
}

export interface SubscriptionPlan {
  id: 'essential' | 'growth' | 'custom';
  name: string;
  price: number | null;
  priceLabel: string;
  period: string;
  positioning: string;
  features: string[];
  ctaLabel: string;
  featured: boolean;
}

export interface AuditFormState {
  name: string;
  businessName: string;
  websiteUrl: string;
  email: string;
  notes: string;
  tradeType: string;
  contractSize?: string;
}

export interface AuditMetric {
  category: string;
  score: number;
  status: 'passed' | 'warning' | 'critical';
  title: string;
  finding: string;
  fix: string;
}

export interface AuditReportData {
  url: string;
  businessName: string;
  overallScore: number;
  tier: 'High Performance' | 'Moderate Leakage' | 'Critical Revenue Loss';
  summary: string;
  estimatedMissedBidsMonthly: string;
  metrics: AuditMetric[];
}
