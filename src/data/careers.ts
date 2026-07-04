import { JobOpening } from '@/types'

export const jobOpenings: JobOpening[] = [
  {
    id: 'job-1',
    title: 'Senior Frontend Engineer',
    department: 'Engineering',
    location: 'Remote (US/EU)',
    type: 'Full-time',
    description: 'Lead the development of complex user interfaces for our enterprise products using React and TypeScript.',
    requirements: ['5+ years React experience', 'Deep understanding of state management', 'Experience with large-scale applications']
  },
  {
    id: 'job-2',
    title: 'Product Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Full-time',
    description: 'Shape the user experience and visual design of our core platforms, working closely with engineering and product teams.',
    requirements: ['Portfolio demonstrating complex SaaS design', 'Figma expertise', 'Experience with design systems']
  },
  {
    id: 'job-3',
    title: 'Backend Engineer (Go)',
    department: 'Engineering',
    location: 'Hybrid (SF)',
    type: 'Full-time',
    description: 'Build scalable, high-performance microservices to power our data-intensive applications.',
    requirements: ['Strong Go programming skills', 'Experience with Kubernetes', 'Database optimization expertise']
  },
  {
    id: 'job-4',
    title: 'Cloud Solutions Architect',
    department: 'Infrastructure',
    location: 'Remote',
    type: 'Full-time',
    description: 'Design and oversee the implementation of robust cloud architectures for our enterprise clients.',
    requirements: ['AWS/GCP Certification', 'Terraform expertise', 'Client-facing consulting experience']
  }
]
