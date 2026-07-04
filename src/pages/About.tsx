import { Target, Eye, Heart, Users } from 'lucide-react'
import { Section, SectionTitle, PageHeader, Timeline, Button, Badge } from '@/components/ui'
import TechDashboard from '@/components/visuals/TechDashboard'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { teamMembers } from '@/data/team'
import { company } from '@/data/company'

const valueIcons = [Target, Eye, Heart, Users]

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Ieyal"
        title="We exist to engineer the software that powers tomorrow's enterprises"
        description="Discover who we are, what we believe in, and the journey that brought us here."
      />

      {/* Story — editorial split */}
      <Section>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <AnimatedSection>
            <SectionTitle
              eyebrow="Our Story"
              title="Born from a frustration with mediocre enterprise software"
              description={`Since ${company.foundedYear}, Ieyal Solutions has been driven by one conviction: complex business problems deserve elegant, scalable engineering—not patchwork fixes on legacy systems.`}
              className="mb-0"
            />
            <div className="mt-8 space-y-4 text-ink-secondary leading-relaxed">
              <p>We recognized that many organizations were trapped by systems that couldn't scale, couldn't adapt, and couldn't inspire the teams using them every day.</p>
              <p>We built Ieyal to be the technology partner that helps ambitious companies break free—and build platforms designed for the next decade.</p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <TechDashboard variant="analytics" className="shadow-elevated" />
          </AnimatedSection>
        </div>
      </Section>

      {/* Mission & Vision — dark contrast band */}
      <Section className="relative overflow-hidden bg-surface-100">
        <div className="absolute inset-0 bg-radial-glow opacity-40" />
        <div className="relative grid gap-6 md:grid-cols-2">
          <AnimatedSection>
            <div className="h-full rounded-2xl border border-border bg-surface-200 p-8 md:p-10">
              <Badge className="mb-4">Mission</Badge>
              <h3 className="font-display text-2xl font-bold text-ink">Our Mission</h3>
              <p className="mt-4 text-lg leading-relaxed text-ink-secondary">{company.mission}</p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="h-full rounded-2xl border border-accent/20 bg-accent/5 p-8 md:p-10">
              <Badge variant="accent" className="mb-4">Vision</Badge>
              <h3 className="font-display text-2xl font-bold text-ink">Our Vision</h3>
              <p className="mt-4 text-lg leading-relaxed text-ink-secondary">{company.vision}</p>
            </div>
          </AnimatedSection>
        </div>
      </Section>

      {/* Values — bento grid */}
      <Section>
        <SectionTitle eyebrow="Our Values" title="The principles that guide every decision" align="center" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {company.coreValues.map((value, idx) => {
            const Icon = valueIcons[idx] ?? Target
            return (
              <AnimatedSection key={idx} delay={idx * 0.08}>
                <div className="group h-full rounded-2xl border border-border bg-surface-50 p-6 transition-all duration-300 hover:border-accent/20 hover:bg-surface-100">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/20 bg-accent/10">
                    <Icon size={20} className="text-accent" />
                  </div>
                  <h4 className="mt-5 font-display text-lg font-semibold text-ink">{value.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{value.description}</p>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </Section>

      {/* Journey Timeline */}
      <Section className="bg-surface-50">
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionTitle
            eyebrow="Our Journey"
            title="Milestones that shaped who we are"
            description="Six years of relentless focus on engineering excellence and client success."
            className="mb-0 lg:sticky lg:top-32 lg:self-start"
          />
          <Timeline
            items={company.milestones.map((m) => ({
              id: m.year,
              title: m.title,
              description: m.description,
              date: m.year,
            }))}
          />
        </div>
      </Section>

      {/* Culture */}
      <Section>
        <SectionTitle eyebrow="Culture" title="How we work, learn, and grow together" align="center" />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { title: 'Craft Over Speed', desc: 'We ship fast, but never at the expense of architecture quality or long-term maintainability.' },
            { title: 'Radical Transparency', desc: 'Clients see our code, our process, and our progress. No black boxes, no surprises.' },
            { title: 'Continuous Growth', desc: 'Every engineer gets a learning budget, mentorship, and the freedom to explore new technologies.' },
          ].map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="rounded-2xl border border-border bg-surface-100 p-6 text-center">
                <div className="font-display text-4xl font-bold text-accent/30">{String(i + 1).padStart(2, '0')}</div>
                <h4 className="mt-4 font-display font-semibold text-ink">{item.title}</h4>
                <p className="mt-2 text-sm text-ink-muted">{item.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      {/* Leadership */}
      <Section className="bg-surface-50">
        <SectionTitle eyebrow="Leadership" title="The team driving Ieyal forward" align="center" />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, i) => (
            <AnimatedSection key={member.id} delay={i * 0.1}>
              <div className="group text-center">
                <div className="relative mx-auto mb-5 h-48 w-48 overflow-hidden rounded-2xl border border-border bg-surface-200 transition-all duration-300 group-hover:border-accent/30 group-hover:shadow-glow">
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-surface-300 to-surface-200">
                    <span className="font-display text-4xl font-bold text-accent/40">{member.name.charAt(0)}</span>
                  </div>
                </div>
                <h3 className="font-display text-lg font-semibold text-ink">{member.name}</h3>
                <p className="text-sm text-accent">{member.role}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      {/* Technology & Future */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimatedSection>
            <SectionTitle
              eyebrow="Technology & Future"
              title="Building for what's next"
              description="We're investing in AI-assisted development, edge computing, and the Own product ecosystem to stay at the forefront of enterprise technology."
              className="mb-0"
            />
            <div className="mt-8 flex flex-wrap gap-2">
              {['AI/ML Integration', 'Edge Computing', 'Own Ecosystem', 'Zero-Trust Security', 'Platform Engineering'].map((tech) => (
                <span key={tech} className="rounded-full border border-border px-4 py-2 text-sm text-ink-secondary">{tech}</span>
              ))}
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <TechDashboard variant="tasks" className="shadow-elevated" />
          </AnimatedSection>
        </div>
      </Section>

      {/* CTA */}
      <Section className="section-padding-sm">
        <AnimatedSection>
          <div className="rounded-2xl border border-border bg-surface-100 p-10 text-center md:p-16">
            <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">Ready to join our journey?</h2>
            <p className="mt-3 text-ink-muted">Whether as a client or a team member, we'd love to hear from you.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/careers" magnetic>View Open Roles</Button>
              <Button to="/contact" variant="outline">Contact Us</Button>
            </div>
          </div>
        </AnimatedSection>
      </Section>
    </>
  )
}
