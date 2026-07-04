import { PortfolioItem } from '@/types'

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'port-1',
    title: 'Global Retail Expansion',
    category: 'E-commerce',
    description: 'Migrating a legacy monolithic retailer to a modern headless commerce architecture.',
    client: 'Apex Retail Group',
    challenge: 'Apex suffered from slow page loads and a rigid backend that prevented them from launching international storefronts quickly.',
    solution: 'We implemented a custom OwnCart headless architecture with a Next.js front-end and global edge caching.',
    results: ['3x faster page loads', '45% increase in mobile conversions', 'Launched 3 international sites in 4 weeks'],
    technologies: ['React', 'Next.js', 'OwnCart', 'AWS', 'Stripe']
  },
  {
    id: 'port-2',
    title: 'Financial Data Dashboard',
    category: 'FinTech',
    description: 'A real-time analytics dashboard for institutional investors.',
    client: 'Nexus Capital',
    challenge: 'Nexus needed a secure, low-latency platform to visualize millions of data points in real-time for traders.',
    solution: 'We engineered a robust data pipeline using WebSockets and a highly optimized React front-end for complex charting.',
    results: ['Sub-50ms data latency', 'Adopted by 500+ institutional traders', 'Zero security breaches'],
    technologies: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Redis']
  },
  {
    id: 'port-3',
    title: 'Healthcare Logistics Portal',
    category: 'Logistics',
    description: 'End-to-end supply chain visibility for medical equipment delivery.',
    client: 'MediTrack',
    challenge: 'Tracking sensitive medical shipments was a manual, error-prone process causing delivery delays.',
    solution: 'A modern logistics portal integrating IoT sensor data with an intuitive fleet management interface.',
    results: ['99.9% delivery accuracy', 'Reduced manual tracking hours by 80%', 'Improved compliance reporting'],
    technologies: ['Go', 'Vue.js', 'Kubernetes', 'Google Cloud']
  },
  {
    id: 'port-4',
    title: 'Customer Support Automation',
    category: 'Platform Integration',
    description: 'Implementing an AI-driven support pipeline for a telecommunications provider.',
    client: 'ConnectWave',
    challenge: 'Support agents were overwhelmed by repetitive queries, leading to long wait times.',
    solution: 'We integrated OwnChat with their existing CRM, utilizing custom AI models to deflect common queries.',
    results: ['60% of tier-1 tickets resolved automatically', 'Average wait time dropped from 45 mins to 2 mins'],
    technologies: ['OwnChat', 'Python', 'OpenAI', 'Salesforce API']
  }
]
