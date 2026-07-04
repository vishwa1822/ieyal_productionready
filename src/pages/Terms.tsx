import { Section, PageHeader } from '@/components/ui'

export default function Terms() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        description="The terms governing use of Ieyal Solutions services and website."
      />
      <Section>
        <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-ink-muted">
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">Acceptance of Terms</h2>
            <p className="mt-3">By accessing our website or engaging our services, you agree to these terms and conditions. If you disagree with any part, please do not use our services.</p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">Services</h2>
            <p className="mt-3">Ieyal Solutions provides software engineering, consulting, and product services as described in individual service agreements. Specific deliverables, timelines, and pricing are defined in project-specific contracts.</p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">Intellectual Property</h2>
            <p className="mt-3">Upon full payment, clients retain ownership of custom work product developed under their engagement, unless otherwise specified in the service agreement.</p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">Limitation of Liability</h2>
            <p className="mt-3">Ieyal Solutions shall not be liable for indirect, incidental, or consequential damages arising from the use of our services or website.</p>
          </div>
        </div>
      </Section>
    </>
  )
}
