import { BookOpen, ArrowRight, Clock, Tag } from 'lucide-react'
import { Section, Container, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { blogPosts } from '@/data/blog'

export default function ResourcesSection() {
  const leadPost = blogPosts[0] || {
    id: 'whatsapp-crm-vs-api-guide',
    title: 'WhatsApp CRM vs. WhatsApp Business API: What SMBs Actually Need in 2026',
    excerpt: 'Stop getting confused by corporate jargon. Here is the straightforward breakdown of why personal WhatsApp numbers fail at scale and how API automation fixes it.',
    category: 'Architecture Guide',
    readTime: '6 min read',
    date: 'July 2026',
    linksTo: '/products#ownchat'
  }
  const secondaryPosts = blogPosts.slice(1)

  return (
    <Section className="py-28 md:py-36 bg-[#FCFBF8] relative overflow-hidden border-b border-border select-none" id="resources">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(140,29,64,0.035)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20 gap-6">
          <div>
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/5 border border-accent/15 text-accent font-mono text-xs md:text-sm mb-4">
                <BookOpen size={14} className="text-accent" />
                <span>Section 10 // Curated Knowledge Publication</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-ink tracking-tight leading-[1.08] text-balance">
                Latest Insights & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C1D40] via-[#A63A5B] to-[#C48B5A]">
                  Architectural Guides.
                </span>
              </h2>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={0.1} className="shrink-0">
            <Button to="/blog" variant="outline" size="lg" className="rounded-full font-semibold border-border-strong group-hover:border-accent group-hover:text-accent" magnetic>
              <span>Explore All Publications</span>
              <ArrowRight size={18} />
            </Button>
          </AnimatedSection>
        </div>

        {/* CURATED KNOWLEDGE PUBLICATION (Asymmetrical Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* HERO FEATURE ARTICLE (7 Columns Wide) */}
          <AnimatedSection className="lg:col-span-7 group relative rounded-[2.5rem] bg-white/95 backdrop-blur-2xl border border-border-strong/80 p-8 sm:p-12 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#8C1D40] via-[#A63A5B] to-[#7562E0]" />
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-6">
              <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
                <span className="px-3 py-1 rounded-full bg-accent/10 text-accent font-bold uppercase border border-accent/20">
                  ⚡ {leadPost.category}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={13} />
                  <span>{leadPost.readTime}</span>
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-ink tracking-tight leading-snug group-hover:text-accent transition-colors">
                {leadPost.title}
              </h3>

              <p className="text-base sm:text-lg text-ink-secondary leading-relaxed font-normal">
                {leadPost.excerpt}
              </p>

              {/* Editorial Reading Progress & Keywords */}
              <div className="p-4 rounded-2xl bg-surface-100 border border-border/80 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
                <div className="flex items-center gap-2 text-ink-secondary">
                  <Tag size={14} className="text-accent" />
                  <span>KEYWORDS: META_API, SMB_SCALE, AUTOMATION</span>
                </div>
                <span className="text-emerald-700 font-bold">100% TECHNICAL CLARITY</span>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-border flex items-center justify-between">
              <span className="text-xs font-mono text-ink-muted">{leadPost.date} // FOUNDER EDITORIAL</span>
              <Button to={leadPost.linksTo || '/blog'} variant="ghost" size="md" className="p-0 font-bold text-accent group-hover:translate-x-1 transition-transform">
                <span>Read Full Architectural Breakdown →</span>
              </Button>
            </div>
          </AnimatedSection>

          {/* SECONDARY GUIDES STACK (5 Columns Wide) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            {secondaryPosts.map((post, index) => {
              return (
                <AnimatedSection
                  key={post.id}
                  delay={0.15 + index * 0.15}
                  className="flex-1 group relative rounded-[2.5rem] bg-white/90 backdrop-blur-xl border border-border-strong/80 p-8 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
                      <span className="px-2.5 py-0.5 rounded bg-surface-200 text-ink font-bold uppercase border border-border">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        <span>{post.readTime}</span>
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-tight leading-snug group-hover:text-accent transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-sm text-ink-secondary leading-relaxed font-normal line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-border flex items-center justify-between">
                    <span className="text-xs font-mono text-ink-muted">{post.date}</span>
                    <Button to={post.linksTo || '/blog'} variant="ghost" size="sm" className="p-0 font-bold text-accent group-hover:translate-x-1 transition-transform">
                      <span>Read Guide →</span>
                    </Button>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>

        </div>

      </Container>
    </Section>
  )
}
