import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { Trophy, Star, ShieldCheck, Briefcase, Zap, Globe, Target, Building2, Code2 } from 'lucide-react'
import { Section, Container } from '@/components/ui'
import { cn } from '@/lib/utils'

const timelineData = [
  {
    year: '2020',
    title: 'Company Founded',
    icon: Building2,
    content: 'Founded in Thiruvarur, Tamil Nadu, Ieyal Solutions began with a vision to become a Complete Digital Partner, delivering innovative software solutions, enterprise applications, branding, cloud technologies, and business automation.',
  },
  {
    year: '2022',
    title: 'Growing SaaS Ecosystem',
    icon: Globe,
    content: (
      <div className="space-y-3">
        <p className="text-ink-muted">Successfully expanded our software ecosystem with:</p>
        <ul className="space-y-1.5 pl-2">
          <li className="relative pl-4 before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent text-ink-secondary">OwnChat</li>
          <li className="relative pl-4 before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent text-ink-secondary">OwnCart</li>
          <li className="relative pl-4 before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent-secondary text-ink-secondary">OwnTask (In Development)</li>
          <li className="relative pl-4 before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent-secondary text-ink-secondary">OwnRewards (In Development)</li>
        </ul>
      </div>
    )
  },
  {
    year: '2025',
    title: 'Global Startup Summit 2025',
    icon: Trophy,
    content: 'OwnChat was showcased at the Global Startup Summit 2025, recognizing innovation in business messaging, customer engagement, and automation technologies.',
  },
  {
    year: '2026',
    title: 'Meta Certified Team (2026)',
    icon: Star,
    content: (
      <div className="space-y-4">
        <p className="text-ink-muted">The OwnChat team officially achieved Meta Certification.</p>
        <div className="grid gap-3 sm:grid-cols-2 mt-4">
          <div className="rounded-xl border border-border/50 bg-surface-50/50 p-4 transition-colors hover:border-accent/30 hover:bg-surface-50">
            <h4 className="font-semibold text-ink text-sm">Abdul Rahman</h4>
            <p className="text-xs font-medium text-accent mb-2.5">Meta Certified Business Strategist</p>
            <div className="flex flex-wrap gap-1.5">
              {['Business Messaging', 'Customer Engagement', 'WhatsApp Auto', 'Instagram Auto'].map(s => (
                <span key={s} className="rounded border border-border bg-surface-100 px-1.5 py-0.5 text-[10px] text-ink-secondary">{s}</span>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-border/50 bg-surface-50/50 p-4 transition-colors hover:border-accent/30 hover:bg-surface-50">
            <h4 className="font-semibold text-ink text-sm">Haje Abudhahhir</h4>
            <p className="text-xs font-medium text-accent mb-2.5">Meta Certified Technical Professional</p>
            <div className="flex flex-wrap gap-1.5">
              {['WhatsApp Cloud API', 'Enterprise Integration', 'Secure Messaging', 'Infrastructure'].map(s => (
                <span key={s} className="rounded border border-border bg-surface-100 px-1.5 py-0.5 text-[10px] text-ink-secondary">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    year: 'ALLIANCES',
    title: 'Strategic Technology Partnerships',
    icon: ShieldCheck,
    content: (
      <div className="space-y-4">
        <div className="relative pl-4 before:absolute before:bottom-0 before:left-0 before:top-1 before:w-[2px] before:rounded-full before:bg-accent/40">
          <h4 className="font-semibold text-ink text-sm">Official Razorpay Partner</h4>
          <p className="mt-1 text-sm text-ink-muted">Delivering secure, scalable payment integration solutions that enable businesses to streamline digital transactions with confidence.</p>
        </div>
        <div className="relative pl-4 before:absolute before:bottom-0 before:left-0 before:top-1 before:w-[2px] before:rounded-full before:bg-accent/40">
          <h4 className="font-semibold text-ink text-sm">Official Petpooja Partner</h4>
          <p className="mt-1 text-sm text-ink-muted">Empowering restaurants and food businesses through seamless POS integration, digital ordering, and operational automation.</p>
        </div>
      </div>
    )
  },
  {
    year: 'B2B/B2C',
    title: 'Strategic Business Collaborations',
    icon: Briefcase,
    content: 'Established long-term B2B and B2C collaborations with digital agencies and technology partners, enabling the delivery of enterprise-grade software, web applications, mobile platforms, branding, and digital transformation solutions.',
  },
  {
    year: 'CULTURE',
    title: 'Employee Excellence',
    icon: Target,
    content: 'Rated 4.3/5 on AmbitionBox, reflecting a culture focused on innovation, collaboration, learning, and professional growth.',
  },
  {
    year: 'STACK',
    title: 'Technology Excellence',
    icon: Code2,
    content: (
      <div className="space-y-3">
        <p className="text-ink-muted">Delivering scalable digital solutions using:</p>
        <div className="flex flex-wrap gap-2">
          {['Flutter', 'Golang', 'Node.js', 'Angular', 'Ionic', 'JavaScript', 'HTML5', 'CSS3', 'SEO', 'Branding', 'Cloud Technologies', 'UI/UX Design'].map(tech => (
            <span key={tech} className="rounded-md border border-border bg-surface px-2 py-1 text-[11px] font-medium text-ink-secondary transition-colors hover:border-accent hover:text-accent shadow-sm">{tech}</span>
          ))}
        </div>
      </div>
    )
  },
  {
    year: 'SOCIAL',
    title: 'Growing Digital Presence',
    icon: Zap,
    content: 'Continuously sharing product launches, company milestones, technology insights, and innovation through LinkedIn, YouTube, Instagram, and Facebook.',
  }
]

function TimelineItem({ item, index }: { item: typeof timelineData[0], index: number }) {
  const isEven = index % 2 === 0
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-20% 0px" })

  return (
    <div ref={ref} className="relative flex flex-col md:flex-row items-start md:items-center w-full mb-16 md:mb-24 last:mb-0">
      
      {/* Mobile View - Top Header (Year + Icon) */}
      <div className="md:hidden flex items-center gap-4 w-full mb-4 relative z-10 pl-2">
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-accent/30 bg-surface-100 shadow-glow relative z-20"
        >
          <item.icon size={20} className="text-accent" />
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-display text-2xl font-bold text-ink"
        >
          {item.year}
        </motion.div>
      </div>

      {/* Desktop Layout - Alternating Flex Items */}
      
      {/* The actual Card side */}
      <div className={cn("hidden md:flex w-1/2", isEven ? "justify-end pr-10 lg:pr-16 order-1" : "justify-start pl-10 lg:pl-16 order-2")}>
        <motion.div
          initial={{ opacity: 0, x: isEven ? -40 : 40, y: 20 }}
          animate={isInView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: isEven ? -40 : 40, y: 20 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative group w-full max-w-lg"
        >
          <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-b from-accent/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 blur-sm" />
          <div className="relative surface-elevated rounded-3xl p-6 lg:p-8 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_20px_60px_-15px_rgba(166,30,59,0.06)] group-hover:border-accent/30">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg lg:text-xl font-bold text-ink transition-transform duration-300 group-hover:-translate-y-0.5">{item.title}</h3>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-50 text-ink-muted transition-all duration-300 group-hover:bg-accent/10 group-hover:text-accent group-hover:border-accent/40 group-hover:scale-110 group-hover:rotate-6 shadow-sm">
                <item.icon size={18} />
              </div>
            </div>
            <div className="text-sm leading-relaxed text-ink-muted group-hover:text-ink-secondary transition-colors duration-300">
              {typeof item.content === 'string' ? <p>{item.content}</p> : item.content}
            </div>
          </div>
        </motion.div>
      </div>

      {/* The empty side to force flex balance */}
      <div className={cn("hidden md:block w-1/2", isEven ? "order-2" : "order-1")} />

      {/* Desktop Center Node */}
      <div className="hidden md:flex absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] items-center justify-center z-10">
        {/* Connection node */}
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.2, type: "spring", bounce: 0.4 }}
          className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-accent/30 bg-surface shadow-[0_0_20px_rgba(166,30,59,0.08)] z-20 group hover:border-accent hover:bg-surface-100 transition-colors"
        >
          <div className="h-2 w-2 rounded-full bg-accent transition-transform duration-500 group-hover:scale-[2.5]" />
        </motion.div>
        
        {/* Desktop Floating Year */}
        <motion.div 
          initial={{ opacity: 0, filter: "blur(10px)", x: isEven ? 20 : -20 }}
          animate={isInView ? { opacity: 0.08, filter: "blur(0px)", x: 0 } : { opacity: 0, filter: "blur(10px)", x: isEven ? 20 : -20 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className={cn(
            "absolute whitespace-nowrap font-display text-5xl lg:text-7xl font-black tracking-tighter text-white select-none pointer-events-none transition-opacity duration-300 group-hover:opacity-10",
            isEven ? "left-24" : "right-24"
          )}
        >
          {item.year}
        </motion.div>
      </div>

      {/* Mobile Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="md:hidden relative group w-full pl-8"
      >
        <motion.div 
          initial={{ height: 0 }}
          animate={isInView ? { height: '100%' } : { height: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="absolute left-[31px] -top-12 -bottom-24 w-[2px] bg-gradient-to-b from-accent/50 via-accent/20 to-transparent z-0 origin-top" 
        />
        <div className="relative z-10 surface-elevated rounded-2xl p-6 transition-all duration-300 hover:border-accent/30 hover:shadow-glow">
          <h3 className="font-display text-lg font-bold text-ink mb-3">{item.title}</h3>
          <div className="text-sm leading-relaxed text-ink-muted">
            {typeof item.content === 'string' ? <p>{item.content}</p> : item.content}
          </div>
        </div>
      </motion.div>

    </div>
  )
}

export default function Achievements() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"]
  })

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])
  
  return (
    <Section className="relative overflow-hidden bg-surface-50 py-24 md:py-32" id="achievements">

      <Container className="relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center mb-20 md:mb-32"
        >
          <div className="inline-flex items-center justify-center rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 mb-6 text-sm font-medium text-accent">
            Company Journey
          </div>
          <h2 className="text-balance text-4xl md:text-5xl lg:text-6xl font-display font-bold text-ink mb-6 tracking-tight">
            Built on Innovation. <br/>
            <span className="text-gradient">Recognized by Industry.</span>
          </h2>
          <p className="text-lg md:text-xl text-ink-muted leading-relaxed max-w-2xl mx-auto">
            From a growing technology company founded in 2020 to building a connected SaaS ecosystem and establishing strategic partnerships with globally recognized platforms, our journey reflects continuous innovation, trusted delivery, and long-term business impact.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative mx-auto max-w-5xl">
          {/* Desktop Timeline Line */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-0 -translate-x-1/2 w-[2px] bg-border overflow-hidden rounded-full">
            <motion.div 
              className="absolute left-0 right-0 top-0 bg-gradient-to-b from-accent via-accent to-transparent w-full"
              style={{ height: lineHeight, filter: "drop-shadow(0 0 8px rgba(166,30,59,0.2))" }}
            />
          </div>

          <div className="flex flex-col relative pb-12">
            {timelineData.map((item, idx) => (
              <TimelineItem key={idx} item={item} index={idx} />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}
