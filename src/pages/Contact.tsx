import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react'
import { Section, SectionTitle, PageHeader, Input, Textarea, Button, Accordion } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { company } from '@/data/company'

const contactFaqs = [
  {
    id: 'cfaq-1',
    title: 'How quickly will you respond to my inquiry?',
    content: 'Our team aims to respond to all business inquiries within 24 business hours to schedule an initial discovery call.',
  },
  {
    id: 'cfaq-2',
    title: 'Do you sign NDAs?',
    content: 'Yes. We take confidentiality seriously and are happy to sign a Non-Disclosure Agreement before discussing your project specifics.',
  },
  {
    id: 'cfaq-3',
    title: 'What should I prepare for the discovery call?',
    content: 'A high-level overview of your business goals, target audience, technical constraints, and desired timelines helps us make the most of our first conversation.',
  },
]

const contactMethods = [
  { icon: Mail, label: 'General Inquiries', value: company.email, href: `mailto:${company.email}` },
  { icon: Mail, label: 'Sales', value: company.salesEmail, href: `mailto:${company.salesEmail}` },
  { icon: Phone, label: 'Phone', value: company.phone, href: `tel:${company.phone}` },
  { icon: MapPin, label: 'Headquarters', value: company.address },
  { icon: Clock, label: 'Business Hours', value: 'Mon–Fri: 9:00 AM – 6:00 PM (PST)' },
]

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's discuss your next project"
        description="Tell us about your vision. We'll respond within 24 business hours with a path forward."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Form */}
          <AnimatedSection className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-surface-50 p-8 md:p-10">
              <SectionTitle
                eyebrow="Get in Touch"
                title="Send us a message"
                description="The more context you provide, the better we can prepare for our conversation."
                className="mb-8"
              />
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Input id="firstName" label="First Name" placeholder="Jane" required />
                  <Input id="lastName" label="Last Name" placeholder="Doe" required />
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Input id="email" type="email" label="Email Address" placeholder="jane@company.com" required />
                  <Input id="phone" type="tel" label="Phone Number" placeholder="+1 (555) 000-0000" />
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="service" className="text-sm font-medium text-ink-secondary">Service of Interest</label>
                    <select
                      id="service"
                      className="rounded-xl border border-border bg-surface-100 px-4 py-3 text-sm text-ink outline-none transition-all focus:border-accent/50 focus:ring-1 focus:ring-accent/30"
                    >
                      <option>Software Engineering</option>
                      <option>Cloud & Infrastructure</option>
                      <option>UI/UX Design</option>
                      <option>IT Consulting</option>
                      <option>Data & Analytics</option>
                      <option>Enterprise Support</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="budget" className="text-sm font-medium text-ink-secondary">Estimated Budget</label>
                    <select
                      id="budget"
                      className="rounded-xl border border-border bg-surface-100 px-4 py-3 text-sm text-ink outline-none transition-all focus:border-accent/50 focus:ring-1 focus:ring-accent/30"
                    >
                      <option>$10k – $25k</option>
                      <option>$25k – $50k</option>
                      <option>$50k – $100k</option>
                      <option>$100k+</option>
                    </select>
                  </div>
                </div>
                <Input id="company" label="Company Name" placeholder="Your Company Ltd." />
                <Textarea id="message" label="Project Details" placeholder="Tell us about what you're looking to build, your timeline, and any technical constraints..." rows={5} required />
                <Button type="submit" size="lg" magnetic className="w-full sm:w-auto">
                  Submit Inquiry
                  <Send size={16} />
                </Button>
              </form>
            </div>
          </AnimatedSection>

          {/* Info sidebar */}
          <div className="space-y-6 lg:col-span-5">
            <AnimatedSection delay={0.1}>
              <div className="rounded-2xl border border-border bg-surface-50 p-8">
                <h3 className="font-display text-lg font-semibold text-ink">Contact Information</h3>
                <ul className="mt-6 space-y-5">
                  {contactMethods.map((method) => (
                    <li key={method.label} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10">
                        <method.icon size={18} className="text-accent" />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-ink-secondary">{method.label}</h4>
                        {method.href ? (
                          <a href={method.href} className="mt-0.5 text-sm text-ink-muted transition-colors hover:text-accent">
                            {method.value}
                          </a>
                        ) : (
                          <p className="mt-0.5 text-sm leading-relaxed text-ink-muted">{method.value}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="overflow-hidden rounded-2xl border border-border bg-surface-100">
                <div className="relative aspect-video bg-surface-200">
                  <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin size={32} className="mx-auto text-accent" />
                      <p className="mt-3 text-sm font-medium text-ink-secondary">San Francisco, CA</p>
                      <p className="text-xs text-ink-faint">Tech District Headquarters</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div>
                <h3 className="mb-4 font-display font-semibold text-ink">Before you reach out</h3>
                <Accordion items={contactFaqs} />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </Section>
    </>
  )
}
