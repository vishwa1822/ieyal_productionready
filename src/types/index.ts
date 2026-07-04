export type NavBadgeType = 'Live' | 'Beta' | 'New' | 'Enterprise'

export interface NavSubItem {
  id: string
  label: string
  path: string
  description?: string
  icon?: string
  badge?: NavBadgeType
}

export interface NavSection {
  title?: string
  items: NavSubItem[]
}

export interface PromoCard {
  title: string
  description: string
  ctaLabel: string
  ctaPath: string
  badge?: string
}

export interface NavLink {
  label: string
  path: string
  type?: 'link' | 'mega-products' | 'mega-solutions' | 'dropdown'
  sections?: NavSection[]
  promoCard?: PromoCard
  footerAction?: {
    label: string
    path: string
  }
}

export interface SocialLink {
  label: string
  url: string
  icon: 'linkedin' | 'twitter' | 'facebook' | 'instagram' | 'github'
}

export interface ServiceItem {
  id: string
  title: string
  description: string
  icon: string
  problem?: string
  solution?: string
  businessValue?: string
  process?: string[]
  technologies?: string[]
}

export interface ProductItem {
  id: string
  title: string
  description: string
  category: string
  overview?: string
  features?: string[]
  benefits?: string[]
  targetAudience?: string
  roadmap?: string[]
  isComingSoon?: boolean
  status?: 'Live' | 'Beta'
  tagline?: string
  cta?: string
  ctaLink?: string
}

export interface StatItem {
  id: string
  label: string
  value: number | string
  suffix?: string
  prefix?: string
}

export interface TestimonialItem {
  id: string
  name: string
  role: string
  company: string
  quote: string
}

export interface PortfolioItem {
  id: string
  title: string
  category: string
  description: string
  client?: string
  challenge?: string
  solution?: string
  results?: string[]
  technologies?: string[]
}

export interface TeamMember {
  id: string
  name: string
  role: string
  bio?: string
}

export interface JobOpening {
  id: string
  title: string
  department: string
  location: string
  type: string
  description?: string
  requirements?: string[]
}

export interface BlogPost {
  id: string
  title: string
  excerpt: string
  date: string
  category: string
  readTime?: string
  author?: string
}

export interface IndustryItem {
  id: string
  title: string
  description: string
  cta: string
  ctaLink: string
  iconName: string
}

export interface EcosystemStep {
  id: string
  stepNumber: number
  product: string
  title: string
  explanation: string
  outcome: string
  iconName: string
}

export interface TechPillar {
  id: string
  title: string
  description?: string
  category: string
}
