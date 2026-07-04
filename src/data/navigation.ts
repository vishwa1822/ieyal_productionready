import { NavLink } from '@/types'

export const mainNavLinks: NavLink[] = [
  {
    label: 'Products',
    path: '/products',
    type: 'dropdown',
    sections: [
      {
        title: 'Customer Engagement',
        items: [
          {
            id: 'ownchat',
            label: 'Ownchat',
            path: '/products#ownchat',
            icon: 'MessageSquare',
            badge: 'Live',
            description: 'WhatsApp automation, CRM, and campaigns — all in one.',
          },
        ],
      },
      {
        title: 'Business Operations',
        items: [
          {
            id: 'owncart',
            label: 'Owncart',
            path: '/products#owncart',
            icon: 'ShoppingCart',
            badge: 'Beta',
            description: 'A Shopify alternative built for India-first commerce.',
          },
          {
            id: 'ownrewards',
            label: 'OwnRewards',
            path: '/products#ownrewards',
            icon: 'Award',
            badge: 'Beta',
            description: 'Smart loyalty and feedback journeys on WhatsApp.',
          },
          {
            id: 'owntask',
            label: 'OwnTask',
            path: '/products#owntask',
            icon: 'CheckSquare',
            badge: 'Beta',
            description: 'Organize everything. Automate the rest.',
          },
        ],
      },
    ],
    footerAction: {
      label: 'View All Products →',
      path: '/products',
    },
  },
  {
    label: 'Solutions',
    path: '/services',
    type: 'mega-solutions',
    sections: [
      {
        title: 'Industry Verticals',
        items: [
          {
            id: 'restaurants',
            label: 'Restaurants & Food',
            path: '/services#restaurants',
            icon: 'Utensils',
            description: 'Take orders, manage loyalty, and automate customer chat — all on WhatsApp.',
          },
          {
            id: 'retail',
            label: 'Retail & D2C',
            path: '/services#retail',
            icon: 'Store',
            description: 'Run campaigns, sell online, and reward repeat customers.',
          },
          {
            id: 'local-delivery',
            label: 'Local Delivery',
            path: '/services#delivery',
            icon: 'Truck',
            description: 'Manage orders, checkout, and delivery workflows on WhatsApp.',
          },
        ],
      },
    ],
    footerAction: {
      label: 'View All Solutions →',
      path: '/services',
    },
  },
  {
    label: 'Technology',
    path: '/technology',
    type: 'link',
  },
  {
    label: 'Company',
    path: '/about',
    type: 'dropdown',
    sections: [
      {
        title: 'Company',
        items: [
          {
            id: 'about-us',
            label: 'About Us',
            path: '/about',
            icon: 'Building2',
            description: 'Our mission, vision, and story.',
          },
          {
            id: 'culture',
            label: 'Culture',
            path: '/about#culture',
            icon: 'HeartHandshake',
            description: 'We don’t pitch culture, we practice it.',
          },
          {
            id: 'leadership',
            label: 'Leadership',
            path: '/about#leadership',
            icon: 'Users2',
            description: 'A founder-led team, hands-on every day.',
          },
          {
            id: 'milestones',
            label: 'Milestones',
            path: '/about#milestones',
            icon: 'Trophy',
            description: 'Market validation and momentum.',
          },
          {
            id: 'careers',
            label: 'Careers',
            path: '/about#careers',
            icon: 'Briefcase',
            description: 'Build the future of SMB software with us.',
          },
        ],
      },
    ],
  },
  {
    label: 'Resources',
    path: '/achievements',
    type: 'dropdown',
    sections: [
      {
        title: 'Resources',
        items: [
          {
            id: 'blog',
            label: 'Blog',
            path: '/achievements#blog',
            icon: 'BookOpen',
            description: 'Practical guides, product updates, and SMB stories.',
          },
          {
            id: 'case-studies',
            label: 'Case Studies',
            path: '/achievements#case-studies',
            icon: 'FileText',
            description: 'Real businesses, real results with iEYAL.',
          },
          {
            id: 'press-kit',
            label: 'Press Kit',
            path: '/achievements#press-kit',
            icon: 'Newspaper',
            description: 'Everything press and partners need.',
          },
          {
            id: 'help-center',
            label: 'Help Center',
            path: '/achievements#help-center',
            icon: 'HelpCircle',
            description: 'Guides, FAQs, and troubleshooting.',
          },
        ],
      },
    ],
  },
  {
    label: 'Pricing',
    path: '/contact',
    type: 'link',
  },
]

export const footerNavLinks: NavLink[] = [
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
]
