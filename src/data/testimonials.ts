import { TestimonialItem } from '@/types'

export interface ExtendedTestimonialItem extends TestimonialItem {
  productUsed?: string
  resultMetric?: string
}

export const testimonials: ExtendedTestimonialItem[] = [
  {
    id: 'test-placeholder-1',
    name: '[Customer Name]',
    role: 'Owner',
    company: '[Business Name, Type — e.g., "Owner, XYZ Restaurant"]',
    quote: "[1–2 sentence outcome-focused quote — e.g., 'We stopped missing orders the day we switched to Ownchat.']",
    productUsed: '[Ownchat / Owncart / OwnRewards / OwnTask]',
    resultMetric: '[e.g., "30% faster response time"]',
  },
  {
    id: 'test-placeholder-2',
    name: '[Customer Name]',
    role: 'Operator',
    company: '[Business Name, Type — e.g., "Retail Shop Owner"]',
    quote: "[1–2 sentence outcome-focused quote — e.g., 'We stopped missing orders the day we switched to Ownchat.']",
    productUsed: '[Ownchat / Owncart / OwnRewards / OwnTask]',
    resultMetric: '[e.g., "2x repeat customer growth"]',
  },
  {
    id: 'test-placeholder-3',
    name: '[Customer Name]',
    role: 'Founder',
    company: '[Business Name, Type — e.g., "Hyperlocal Delivery Lead"]',
    quote: "[1–2 sentence outcome-focused quote — e.g., 'We stopped missing orders the day we switched to Ownchat.']",
    productUsed: '[Ownchat / Owncart / OwnRewards / OwnTask]',
    resultMetric: '[e.g., "Zero missed SLA deadlines"]',
  },
]
