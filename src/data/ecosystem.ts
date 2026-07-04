import { EcosystemStep } from '@/types'

export const ecosystemSteps: EcosystemStep[] = [
  {
    id: 'eco-step-1',
    stepNumber: 1,
    product: 'Ownchat',
    title: 'Customer Message',
    explanation: 'A customer messages your business on WhatsApp. Ownchat routes it, auto-replies, or hands it to your team inbox.',
    outcome: 'No missed conversations, no manual triage',
    iconName: 'MessageSquare',
  },
  {
    id: 'eco-step-2',
    stepNumber: 2,
    product: 'Owncart',
    title: 'In-Chat Checkout',
    explanation: 'That conversation becomes an order — checkout happens right inside WhatsApp.',
    outcome: 'Sales close where the conversation already is',
    iconName: 'ShoppingCart',
  },
  {
    id: 'eco-step-3',
    stepNumber: 3,
    product: 'OwnRewards',
    title: 'Automated Loyalty',
    explanation: 'After purchase, the customer is automatically enrolled in cashback, feedback, and referral flows.',
    outcome: 'Repeat customers, without extra staff effort',
    iconName: 'Award',
  },
  {
    id: 'eco-step-4',
    stepNumber: 4,
    product: 'OwnTask',
    title: 'Team Fulfillment',
    explanation: 'Behind the scenes, your team manages fulfillment, SLAs, and follow-ups on a shared workflow board.',
    outcome: 'Nothing falls through the cracks',
    iconName: 'CheckSquare',
  },
  {
    id: 'eco-step-5',
    stepNumber: 5,
    product: 'iEYAL Platform',
    title: 'Business Growth',
    explanation: 'Every step connects smoothly in real time across the unified WhatsApp-native architecture.',
    outcome: 'Predictable scale and effortless customer retention',
    iconName: 'TrendingUp',
  },
]
