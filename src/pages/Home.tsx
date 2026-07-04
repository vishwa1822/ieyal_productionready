import {
  Hero,
  TrustIndicators,
  WhyIeyalExists,
  EcosystemShowcaseSection,
  ProductsSection,
  EcosystemFlowSection,
  IndustriesSection,
  TechShowcaseSection,
  MarketValidationSection,
  LeadershipSection,
  TestimonialsSection,
  ResourcesSection,
  FinalCTASection,
} from '@/components/sections'

export default function Home() {
  return (
    <>
      {/* LOCKED SECTIONS — DO NOT TOUCH UNDER ANY CIRCUMSTANCES */}
      <Hero />
      <TrustIndicators />

      {/* RESTRUCTURED WORLD-CLASS ENTERPRISE SAAS HOMEPAGE (SECTIONS 3 - 13) */}
      <WhyIeyalExists />
      <EcosystemShowcaseSection />
      <ProductsSection />
      <EcosystemFlowSection />
      <IndustriesSection />
      <TechShowcaseSection />
      <MarketValidationSection />
      <LeadershipSection />
      <TestimonialsSection />
      <ResourcesSection />
      <FinalCTASection />
    </>
  )
}
