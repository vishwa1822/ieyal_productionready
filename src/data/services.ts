import { ServiceItem } from '@/types'

export const services: ServiceItem[] = [
  {
    id: 'svc-1',
    title: 'Software Engineering',
    description: 'Custom, scalable, and robust enterprise applications built with modern stacks.',
    icon: 'Code2',
    problem: 'Businesses struggle with legacy systems that slow down innovation and scale poorly.',
    solution: 'We build tailored software architectures using modern microservices and front-end frameworks.',
    businessValue: 'Reduce time-to-market by 30% and ensure 99.99% system reliability.',
    process: ['Requirement Analysis', 'System Architecture', 'Agile Development', 'Rigorous QA', 'Deployment'],
    technologies: ['React', 'Node.js', 'Go', 'PostgreSQL', 'GraphQL']
  },
  {
    id: 'svc-2',
    title: 'Cloud & Infrastructure',
    description: 'Secure, scalable cloud architectures and DevOps pipelines.',
    icon: 'Cloud',
    problem: 'Infrastructures are often fragile, expensive to run, and hard to scale during traffic spikes.',
    solution: 'We implement scalable, cost-optimized cloud architectures using industry best practices.',
    businessValue: 'Cut infrastructure costs by up to 40% and achieve seamless global scaling.',
    process: ['Infrastructure Audit', 'Cloud Strategy', 'Migration Planning', 'CI/CD Implementation', 'Monitoring Setup'],
    technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Datadog']
  },
  {
    id: 'svc-3',
    title: 'UI/UX Design',
    description: 'Intuitive, beautiful, and user-centric interfaces for complex platforms.',
    icon: 'PenTool',
    problem: 'Complex software often suffers from poor adoption due to confusing user interfaces.',
    solution: 'Our design team creates intuitive, accessible, and stunning user experiences tailored to your audience.',
    businessValue: 'Increase user engagement by 50% and dramatically lower support ticket volumes.',
    process: ['User Research', 'Wireframing', 'Prototyping', 'Visual Design', 'Usability Testing'],
    technologies: ['Figma', 'Framer', 'Storybook', 'Tailwind CSS']
  },
  {
    id: 'svc-4',
    title: 'IT Consulting & Strategy',
    description: 'Expert guidance to navigate digital transformation and technology adoption.',
    icon: 'Briefcase',
    problem: 'Leadership teams face analysis paralysis when choosing technical directions.',
    solution: 'We provide actionable, data-driven strategic roadmaps aligned with your business goals.',
    businessValue: 'Mitigate technical risk and align IT investments directly with revenue growth.',
    process: ['Discovery Workshops', 'Tech Stack Evaluation', 'Risk Assessment', 'Roadmap Creation', 'Executive Alignment'],
    technologies: ['Enterprise Architecture', 'Agile Coaching', 'Vendor Assessment']
  },
  {
    id: 'svc-5',
    title: 'Data & Analytics',
    description: 'Transforming raw data into actionable business intelligence.',
    icon: 'BarChart3',
    problem: 'Companies sit on vast amounts of data but struggle to extract actionable insights.',
    solution: 'We engineer robust data pipelines and interactive dashboards for real-time decision making.',
    businessValue: 'Unlock new revenue streams through predictive analytics and data-driven targeting.',
    process: ['Data Source Integration', 'Data Warehousing', 'Pipeline Engineering', 'Analytics Dashboarding', 'Machine Learning Setup'],
    technologies: ['Snowflake', 'dbt', 'Python', 'Tableau', 'TensorFlow']
  },
  {
    id: 'svc-6',
    title: 'Enterprise Support',
    description: '24/7 maintenance, security patching, and system optimization.',
    icon: 'LifeBuoy',
    problem: 'Post-launch, applications can degrade in performance and security without dedicated upkeep.',
    solution: 'Our dedicated support teams provide proactive monitoring and rapid incident resolution.',
    businessValue: 'Ensure business continuity and protect brand reputation from downtime.',
    process: ['SLA Definition', '24/7 Monitoring', 'Security Patching', 'Performance Tuning', 'Disaster Recovery'],
    technologies: ['PagerDuty', 'Sentry', 'New Relic', 'Jira Service Management']
  }
]
