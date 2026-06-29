// ============ TYPE DEFINITIONS ============

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  description: string;
  features: string[];
  popular: boolean;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface KPICard {
  id: number;
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: string;
}

export interface ChartDataPoint {
  month: string;
  revenue: number;
  users: number;
  conversions: number;
}

export interface ActivityLog {
  id: number;
  action: string;
  user: string;
  timestamp: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

// ============ FEATURES DATA ============

export const featuresData: Feature[] = [
  {
    id: 1,
    title: 'Advanced Analytics',
    description: 'Get deep insights into your business metrics with real-time dashboards and comprehensive reporting tools.',
    icon: 'BarChart3',
  },
  {
    id: 2,
    title: 'Team Collaboration',
    description: 'Work seamlessly with your team using shared workspaces, real-time editing, and integrated communication.',
    icon: 'Users',
  },
  {
    id: 3,
    title: 'Automated Workflows',
    description: 'Save hours every week by automating repetitive tasks with our intelligent workflow builder.',
    icon: 'Zap',
  },
  {
    id: 4,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption, SSO integration, and compliance certifications to keep your data safe.',
    icon: 'Shield',
  },
  {
    id: 5,
    title: 'Cloud Integration',
    description: 'Connect with 200+ popular tools and services. Sync your data effortlessly across platforms.',
    icon: 'Cloud',
  },
  {
    id: 6,
    title: '24/7 Priority Support',
    description: 'Our dedicated support team is always available to help you resolve issues and optimize usage.',
    icon: 'Headphones',
  },
];

// ============ TESTIMONIALS DATA ============

export const testimonialsData: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CTO',
    company: 'TechNova Inc.',
    content: 'TEYZIX Pro transformed how our team operates. The analytics dashboard alone saved us 20 hours per week in manual reporting.',
    avatar: 'SJ',
    rating: 5,
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Product Manager',
    company: 'StartupFlow',
    content: 'The onboarding was incredibly smooth, and the automated workflows have been a game-changer for our product development cycle.',
    avatar: 'MC',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Operations Director',
    company: 'ScaleUp Labs',
    content: 'We evaluated 15 different platforms before choosing TEYZIX Pro. Best decision we made — our team productivity is up 40%.',
    avatar: 'ER',
    rating: 4,
  },
];

// ============ PRICING DATA ============

export const pricingData: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    monthlyPrice: 19,
    annualPrice: 15,
    description: 'Perfect for individuals and small projects getting started.',
    features: [
      'Up to 5 team members',
      '10 GB storage',
      'Basic analytics',
      'Email support',
      '5 automated workflows',
      'Standard integrations',
    ],
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyPrice: 49,
    annualPrice: 39,
    description: 'Ideal for growing teams that need advanced features and analytics.',
    features: [
      'Up to 25 team members',
      '100 GB storage',
      'Advanced analytics & reports',
      'Priority email & chat support',
      'Unlimited automated workflows',
      'All integrations',
      'Custom dashboards',
      'API access',
    ],
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    monthlyPrice: 99,
    annualPrice: 79,
    description: 'For large organizations requiring enterprise-grade capabilities.',
    features: [
      'Unlimited team members',
      '1 TB storage',
      'Enterprise analytics suite',
      '24/7 dedicated support',
      'Unlimited everything',
      'Custom integrations',
      'SSO & advanced security',
      'Dedicated account manager',
      'Custom SLA',
      'On-premise deployment option',
    ],
    popular: false,
  },
];

// ============ FAQ DATA ============

export const faqData: FAQItem[] = [
  {
    id: 1,
    question: 'How does the 14-day free trial work?',
    answer: 'You get full access to all Pro features for 14 days. No credit card required. At the end of the trial, you can choose a plan that suits your needs or continue with limited free access.',
  },
  {
    id: 2,
    question: 'Can I switch plans at any time?',
    answer: 'Yes! You can upgrade or downgrade your plan at any time. When upgrading, you\'ll get immediate access to new features. When downgrading, the change takes effect at the next billing cycle.',
  },
  {
    id: 3,
    question: 'Is my data secure?',
    answer: 'Absolutely. We use AES-256 encryption at rest and TLS 1.3 in transit. We\'re SOC 2 Type II certified, GDPR compliant, and undergo regular third-party security audits.',
  },
  {
    id: 4,
    question: 'Do you offer refunds?',
    answer: 'Yes, we offer a 30-day money-back guarantee on all paid plans. If you\'re not satisfied, contact our support team for a full refund — no questions asked.',
  },
  {
    id: 5,
    question: 'What integrations do you support?',
    answer: 'We support 200+ integrations including Slack, Jira, GitHub, Google Workspace, Microsoft 365, Salesforce, HubSpot, Zapier, and many more. Enterprise plans can request custom integrations.',
  },
  {
    id: 6,
    question: 'Can I invite external collaborators?',
    answer: 'Yes! You can invite guests with limited access to specific projects. Guest users don\'t count toward your team member limit on Pro and Enterprise plans.',
  },
];

// ============ DASHBOARD KPI DATA ============

export const kpiData: KPICard[] = [
  {
    id: 1,
    title: 'Monthly Recurring Revenue',
    value: '$48,560',
    change: '+12.5%',
    changeType: 'positive',
    icon: 'DollarSign',
  },
  {
    id: 2,
    title: 'Active Users',
    value: '2,847',
    change: '+8.2%',
    changeType: 'positive',
    icon: 'Users',
  },
  {
    id: 3,
    title: 'Conversion Rate',
    value: '3.24%',
    change: '-0.4%',
    changeType: 'negative',
    icon: 'TrendingUp',
  },
  {
    id: 4,
    title: 'Avg. Session Duration',
    value: '4m 32s',
    change: '+1.1%',
    changeType: 'positive',
    icon: 'Clock',
  },
];

// ============ CHART DATA ============

export const chartData: ChartDataPoint[] = [
  { month: 'Jan', revenue: 18500, users: 1200, conversions: 156 },
  { month: 'Feb', revenue: 22300, users: 1450, conversions: 189 },
  { month: 'Mar', revenue: 25100, users: 1680, conversions: 210 },
  { month: 'Apr', revenue: 28700, users: 1890, conversions: 245 },
  { month: 'May', revenue: 32400, users: 2100, conversions: 278 },
  { month: 'Jun', revenue: 35800, users: 2340, conversions: 312 },
  { month: 'Jul', revenue: 38200, users: 2510, conversions: 335 },
  { month: 'Aug', revenue: 41500, users: 2650, conversions: 356 },
  { month: 'Sep', revenue: 43900, users: 2720, conversions: 378 },
  { month: 'Oct', revenue: 45200, users: 2780, conversions: 392 },
  { month: 'Nov', revenue: 47100, users: 2810, conversions: 405 },
  { month: 'Dec', revenue: 48560, users: 2847, conversions: 418 },
];

// ============ ACTIVITY LOGS DATA ============

export const activityLogs: ActivityLog[] = [
  {
    id: 1,
    action: 'New user registered',
    user: 'john.doe@email.com',
    timestamp: '2 minutes ago',
    type: 'success',
  },
  {
    id: 2,
    action: 'Payment processed successfully',
    user: 'sarah.smith@company.com',
    timestamp: '15 minutes ago',
    type: 'success',
  },
  {
    id: 3,
    action: 'Workspace settings updated',
    user: 'admin@techcorp.io',
    timestamp: '1 hour ago',
    type: 'info',
  },
  {
    id: 4,
    action: 'Failed login attempt detected',
    user: 'unknown@suspicious.net',
    timestamp: '2 hours ago',
    type: 'warning',
  },
  {
    id: 5,
    action: 'API rate limit exceeded',
    user: 'dev-team@startup.com',
    timestamp: '3 hours ago',
    type: 'error',
  },
  {
    id: 6,
    action: 'New integration connected — Slack',
    user: 'mike@designstudio.co',
    timestamp: '4 hours ago',
    type: 'info',
  },
  {
    id: 7,
    action: 'Plan upgraded to Enterprise',
    user: 'ops@bigcorp.com',
    timestamp: '5 hours ago',
    type: 'success',
  },
  {
    id: 8,
    action: 'Monthly report generated',
    user: 'system@teyzixpro.com',
    timestamp: '6 hours ago',
    type: 'info',
  },
];

// ============ TEAM SIZE OPTIONS ============

export const teamSizeOptions: string[] = [
  'Just me (1)',
  '2-5 members',
  '6-15 members',
  '16-50 members',
  '51-200 members',
  '200+ members',
];