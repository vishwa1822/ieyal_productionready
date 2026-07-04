import { motion } from 'framer-motion'
import { Star, ShieldCheck, Award, Globe, Users, ArrowRight } from 'lucide-react'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { Section, Container, Button } from '@/components/ui'

const trustCredentials = [
  { label: 'Meta Certified Team', icon: Star },
  { label: 'Official Razorpay Partner', icon: ShieldCheck },
  { label: 'Official Petpooja Partner', icon: Award },
  { label: 'Global Startup Recognition', icon: Globe },
  { label: '300+ Businesses Served', icon: Users },
]

const row1Logos = [
  { id: 0, src: '/assets/logos/bigbase2.png', name: 'Bigboss Menswear' },
  { id: 1, src: '/assets/logos/building_doctor.png', name: 'Building Doctor' },
  { id: 2, src: '/assets/logos/e_sandhai.png', name: 'E-Sandhai' },
  { id: 3, src: '/assets/logos/kpn_fresh.png', name: 'KPN Fresh' },
  { id: 4, src: '/assets/logos/kanchi_super_market.png', name: 'Kanchi Super Market' },
  { id: 5, src: '/assets/logos/logo_6.png', name: 'Kurinji Retail' },
  { id: 6, src: '/assets/logos/logo_7.png', name: 'Majestic' },
  { id: 7, src: '/assets/logos/logo_8.png', name: 'Merry Berry' },
  { id: 8, src: '/assets/logos/logo_9.png', name: 'MuscleTech' },
]

const row2Logos = [
  { id: 9, src: '/assets/logos/logo_10.png', name: 'Rate 4 Gold' },
  { id: 10, src: '/assets/logos/logo_11.png', name: 'Roshan' },
  { id: 11, src: '/assets/logos/logo_12.png', name: 'Startup TN' },
  { id: 12, src: '/assets/logos/logo_13.png', name: 'Tamilpreneur' },
  { id: 13, src: '/assets/logos/logo_14.png', name: 'Tositos' },
  { id: 14, src: '/assets/logos/logo_15.png', name: 'VB World' },
  { id: 15, src: '/assets/logos/logo_16.png', name: 'Zam Zam' },
  { id: 16, src: '/assets/logos/logo_17.png', name: 'myHarvest Farms' },
]

export default function TrustIndicators() {
  // Triple the lists to ensure infinite, seamless loop on all screen sizes
  const renderMarqueeList = <T,>(list: T[]) => [...list, ...list, ...list]

  return (
    <Section
      className="py-8 md:py-10 bg-[#FCFBFA] relative overflow-hidden select-none border-b border-[#ECE7E5]"
      id="trust"
    >
      {/* Background dotted grid pattern and premium tech-luxurious styling */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(#ECE7E5 1.5px, transparent 1.5px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Dynamic ambient glow system */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 -translate-y-1/2 w-[700px] h-[350px] bg-[radial-gradient(ellipse_at_center,rgba(255,0,122,0.07),transparent_70%)] blur-[100px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[700px] h-[350px] bg-[radial-gradient(ellipse_at_center,rgba(255,94,54,0.07),transparent_70%)] blur-[100px] animate-pulse" style={{ animationDuration: '10s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-[600px] h-[300px] bg-[radial-gradient(ellipse_at_center,rgba(255,159,10,0.04),transparent_70%)] blur-[100px] animate-pulse" style={{ animationDuration: '12s' }} />
      </div>

      <div className="relative z-20">
        <Container className="text-center mb-3">
          <AnimatedSection>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-3xl md:text-[2.75rem] tracking-tight leading-[1.2] font-extrabold text-[#141B34] text-balance max-w-4xl mx-auto"
            >
              Trusted by{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF007A] via-[#FF5E36] to-[#FF9F0A] select-text">
                Growing Businesses
              </span>
              <br />
              Across India
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-[700px] mx-auto text-[#697386] text-base md:text-lg leading-[1.7] font-normal"
            >
              From ambitious startups to scaling enterprise organizations, industry leaders rely on Ieyal Solutions for mission-critical digital architecture and robust engineering.
            </motion.p>
          </AnimatedSection>

          {/* Premium Glass Pill Badges */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-3 mt-4 max-w-5xl mx-auto"
          >
            {trustCredentials.map((cred, i) => {
              const Icon = cred.icon
              return (
                <div
                  key={i}
                  className="flex items-center gap-2.5 h-[48px] px-5 rounded-full bg-[rgba(255,255,255,0.72)] backdrop-blur-md border border-[#ECE7E5] text-[#141B34] text-xs md:text-sm font-medium shadow-[0_2px_12px_rgba(20,27,52,0.03)] hover:shadow-[0_6px_20px_rgba(255,0,122,0.12)] hover:border-[#FF007A]/30 hover:-translate-y-0.5 hover:bg-white hover:scale-[1.01] transition-all duration-300 cursor-default"
                >
                  <Icon size={15} className="text-[#FF007A] stroke-[2] shrink-0" />
                  <span className="tracking-wide">{cred.label}</span>
                </div>
              )
            })}
          </motion.div>
        </Container>

        {/* Two Horizontal Marquee Rows */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-2 overflow-hidden w-full relative py-0"
        >
          {/* Fading Edge Mask Gradients */}
          <div className="absolute left-0 top-0 bottom-0 z-30 h-full w-20 md:w-44 bg-gradient-to-r from-[#FCFBFA] via-[#FCFBFA]/80 to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 z-30 h-full w-20 md:w-44 bg-gradient-to-l from-[#FCFBFA] via-[#FCFBFA]/80 to-transparent pointer-events-none" />

          {/* Row 1: Left to Right marquee (40s cycle) */}
          <div className="relative flex w-[300%] select-none overflow-hidden">
            <div
              className="flex items-center gap-6 md:gap-8 py-1.5 animate-marquee-right-slow hover:[animation-play-state:paused] will-change-transform"
              style={{ animationDuration: '40s' }}
            >
              {renderMarqueeList(row1Logos).map((item, i) => {
                return (
                  <div
                    key={`${item.id}-${i}`}
                    className="relative flex flex-col items-center shrink-0 py-1.5"
                  >
                    <div
                      className="w-36 h-18 md:w-44 md:h-22 rounded-[16px] p-[1.5px] bg-gradient-to-r from-[#FF007A] via-[#FF5E36] to-[#FF9F0A] transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:z-10 hover:shadow-[0_12px_24px_-6px_rgba(255,0,122,0.22)]"
                    >
                      <div className="w-full h-full flex items-center justify-center rounded-[15px] p-0 bg-white relative overflow-hidden cursor-default group">
                        {/* Glass highlight sheen on hover */}
                        <div
                          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                        />

                        <img
                          src={item.src}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-cover pointer-events-none select-none transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Row 2: Right to Left marquee (40s cycle) */}
          <div className="relative flex w-[300%] select-none overflow-hidden">
            <div
              className="flex items-center gap-6 md:gap-8 py-1.5 animate-marquee-left-slow hover:[animation-play-state:paused] will-change-transform"
              style={{ animationDuration: '42s' }}
            >
              {renderMarqueeList(row2Logos).map((item, i) => {
                return (
                  <div
                    key={`${item.id}-${i}`}
                    className="relative flex flex-col items-center shrink-0 py-1.5"
                  >
                    <div
                      className="w-36 h-18 md:w-44 md:h-22 rounded-[16px] p-[1.5px] bg-gradient-to-r from-[#FF007A] via-[#FF5E36] to-[#FF9F0A] transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:z-10 hover:shadow-[0_12px_24px_-6px_rgba(255,0,122,0.22)]"
                    >
                      <div className="w-full h-full flex items-center justify-center rounded-[15px] p-0 bg-white relative overflow-hidden cursor-default group">
                        {/* Glass highlight sheen on hover */}
                        <div
                          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                        />

                        <img
                          src={item.src}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-cover pointer-events-none select-none transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>

        {/* Bottom trust text & CTA */}
        <Container className="mt-3 max-w-3xl relative z-30 text-center flex flex-col items-center gap-4">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs md:text-sm text-[#697386] font-normal leading-relaxed tracking-wide"
          >
            Your success is our priority. Join hundreds of businesses that trust Ieyal Solutions.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <Button
              to="/contact"
              size="lg"
              className="rounded-full flex items-center gap-2 font-semibold text-sm tracking-wide"
            >
              Join 300+ Brands
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </Container>
      </div>
    </Section>
  )
}

