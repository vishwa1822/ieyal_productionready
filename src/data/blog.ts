import { BlogPost } from '@/types'

export interface ExtendedBlogPost extends BlogPost {
  linksTo?: string
  targetKeyword?: string
}

export const blogPosts: ExtendedBlogPost[] = [
  {
    id: 'post-chat-crm',
    title: 'WhatsApp Business API vs. WhatsApp CRM: What Small Businesses Actually Need',
    excerpt: 'Understanding the difference between raw messaging infrastructure and a structured, team-ready customer operating system for growing businesses.',
    date: '2026-06-20',
    category: 'WhatsApp Commerce',
    readTime: '6 min read',
    author: 'iEYAL Product Team',
    linksTo: '/products#ownchat',
    targetKeyword: 'WhatsApp CRM for small business',
  },
  {
    id: 'post-shopify-alt',
    title: 'Best Shopify Alternatives for India-First Businesses in 2026',
    excerpt: 'Why traditional password-based checkouts cause massive drop-offs in Indian retail, and how in-chat WhatsApp commerce solves it.',
    date: '2026-06-12',
    category: 'AI & Automation',
    readTime: '5 min read',
    author: 'iEYAL Commerce Lead',
    linksTo: '/products#owncart',
    targetKeyword: 'Shopify alternative India',
  },
  {
    id: 'post-loyalty',
    title: 'How to Build a WhatsApp Loyalty Program (Without Losing Your Mind)',
    excerpt: 'Turn one-time buyers into repeat customers with automated cashback and referral workflows that require zero staff follow-up.',
    date: '2026-05-28',
    category: 'SMB Growth Stories',
    readTime: '7 min read',
    author: 'iEYAL Growth Team',
    linksTo: '/products#ownrewards',
    targetKeyword: 'WhatsApp loyalty program',
  },
]
