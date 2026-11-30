// Public product catalogue shown on the IRONHELIX home page.
// To add a product, append an entry here — the Products section renders it automatically.
export interface PublicProduct {
  slug: string
  name: string
  tagline: string
  description: string
  audience: string
  category: string
  pricing: string
  url: string // internal path (e.g. "/pricing") or external URL
  productPage: string // where the Products dropdown sends visitors
  external: boolean
  cta: string
  supportEmail: string
  legal: { terms: string; privacy: string; refund: string }
}

export const publicProducts: PublicProduct[] = [
  {
    slug: 'data-architect',
    name: 'Data Architect',
    tagline: 'Database schema & migration workflows',
    description:
      'Enterprise database lifecycle automation. Converts structured business logic into production SQL schemas, API contracts and zero-downtime migration workflows, with human approval before every deployment.',
    audience: 'SaaS teams, engineering teams and startups',
    category: 'B2B infrastructure / DevTools',
    pricing: 'From $59/month',
    url: '/pricing',
    productPage: '/#product-overview',
    external: false,
    cta: 'View pricing',
    supportEmail: 'support@ironhelixglobal.com',
    legal: { terms: '/terms', privacy: '/privacy', refund: '/refund' },
  },
  {
    slug: 'pinhawk',
    name: 'PinHawk',
    tagline: 'Pinterest intelligence for Chrome',
    description:
      'A Chrome extension that turns normal Pinterest browsing into a research workspace: viral scores, board analysis, keyword research and content gaps. Runs locally in your browser with no Pinterest API use.',
    audience: 'Pinterest marketers, creators and researchers',
    category: 'Browser extension / subscription',
    pricing: 'Free plan; Pro $19.99/year',
    url: 'https://pinhawk.ironhelixglobal.com/',
    productPage: 'https://pinhawk.ironhelixglobal.com/',
    external: true,
    cta: 'Visit PinHawk',
    supportEmail: 'pinhawk-support@ironhelixglobal.com',
    legal: {
      terms: 'https://pinhawk.ironhelixglobal.com/terms',
      privacy: 'https://pinhawk.ironhelixglobal.com/privacy',
      refund: 'https://pinhawk.ironhelixglobal.com/refund',
    },
  },
]
