import { Section, PageHeader } from '@/components/ui'

export default function Privacy() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="How Ieyal Solutions collects, uses, and protects your information."
      />
      <Section>
        <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-ink-muted">
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">Information We Collect</h2>
            <p className="mt-3">We collect information you provide directly, such as contact details submitted through our forms, correspondence with our team, and account information when using our products.</p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">How We Use Your Information</h2>
            <p className="mt-3">We use collected information to respond to inquiries, deliver services, improve our products, and communicate relevant updates. We do not sell personal data to third parties.</p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">Data Security</h2>
            <p className="mt-3">We implement industry-standard security measures including encryption, access controls, and regular security audits to protect your data.</p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">Contact</h2>
            <p className="mt-3">For privacy-related inquiries, contact us at privacy@ieyalsolutions.com.</p>
          </div>
        </div>
      </Section>
    </>
  )
}
