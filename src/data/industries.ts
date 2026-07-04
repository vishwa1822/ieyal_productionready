import { IndustryItem } from '@/types'

export const industries: IndustryItem[] = [
  {
    id: 'ind-restaurants',
    title: 'Restaurants & Food',
    description: 'Take orders, manage loyalty, and automate customer chat — all on WhatsApp.',
    cta: 'See Restaurant Tools →',
    ctaLink: '/services#restaurants',
    iconName: 'Utensils',
  },
  {
    id: 'ind-retail',
    title: 'Retail & D2C',
    description: 'Run campaigns, sell online, and reward repeat customers.',
    cta: 'See Retail Tools →',
    ctaLink: '/services#retail',
    iconName: 'ShoppingBag',
  },
  {
    id: 'ind-delivery',
    title: 'Local & Hyperlocal Delivery',
    description: 'Manage orders, checkout, and delivery workflows in one place.',
    cta: 'See Delivery Tools →',
    ctaLink: '/services#delivery',
    iconName: 'Truck',
  },
]
