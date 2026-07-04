import { Section, SectionTitle, Tabs } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'

const techStacks = [
  { id: 'frontend', label: 'Frontend', techs: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue.js'] },
  { id: 'backend', label: 'Backend', techs: ['Node.js', 'Go', 'Python', 'GraphQL', 'REST APIs'] },
  { id: 'cloud', label: 'Cloud & DevOps', techs: ['AWS', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform'] },
  { id: 'database', label: 'Data', techs: ['PostgreSQL', 'MongoDB', 'Redis', 'Snowflake', 'Elasticsearch'] },
]

export default function TechExpertise() {
  const tabs = techStacks.map((stack) => ({
    id: stack.id,
    label: stack.label,
    content: (
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {stack.techs.map((tech, i) => (
          <AnimatedSection key={tech} delay={i * 0.05}>
            <div className="group flex items-center justify-center rounded-xl border border-border bg-surface-100 px-4 py-5 text-sm font-medium text-ink-secondary transition-all duration-300 hover:border-accent/30 hover:bg-surface-200 hover:text-ink">
              {tech}
            </div>
          </AnimatedSection>
        ))}
      </div>
    ),
  }))

  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionTitle
            eyebrow="Technology"
            title="Built on industry-leading stacks"
            description="We leverage proven technologies to deliver systems that are performant, secure, and built to last."
            className="mb-0 lg:sticky lg:top-32"
          />
        </div>
        <div className="lg:col-span-8">
          <Tabs tabs={tabs} />
        </div>
      </div>
    </Section>
  )
}
