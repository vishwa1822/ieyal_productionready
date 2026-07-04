import { ArrowRight, Clock } from 'lucide-react'
import { Section, SectionTitle, Button, Badge } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { blogPosts } from '@/data/blog'

export default function BlogPreview() {
  const [featured, ...recent] = blogPosts

  return (
    <Section className="bg-surface-50">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionTitle
          eyebrow="Insights"
          title="Engineering perspectives"
          description="Deep dives into architecture, product strategy, and the craft of building at scale."
          className="mb-0"
        />
        <Button to="/blog" variant="outline" className="shrink-0">
          Read the Blog
          <ArrowRight size={16} />
        </Button>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        <AnimatedSection className="lg:col-span-5">
          <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface-100 transition-all duration-300 hover:border-accent/20 hover:shadow-elevated">
            <div className="relative aspect-[16/10] overflow-hidden bg-surface-200">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-surface-300" />
              <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" />
              <div className="absolute bottom-4 left-4">
                <Badge variant="accent">{featured.category}</Badge>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-2 text-xs text-ink-muted">
                <Clock size={12} />
                {featured.readTime}
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-ink transition-colors group-hover:text-accent">
                {featured.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted line-clamp-3">{featured.excerpt}</p>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-xs">
                <span className="font-medium text-ink-secondary">{featured.author}</span>
                <span className="text-ink-faint">{featured.date}</span>
              </div>
            </div>
          </article>
        </AnimatedSection>

        <div className="flex flex-col gap-4 lg:col-span-7">
          {recent.slice(0, 3).map((post, idx) => (
            <AnimatedSection key={post.id} delay={0.1 + idx * 0.08}>
              <article className="group flex gap-5 rounded-2xl border border-border bg-surface-100 p-5 transition-all duration-300 hover:border-accent/20">
                <div className="hidden h-24 w-32 shrink-0 overflow-hidden rounded-xl bg-surface-200 sm:block">
                  <div className="h-full w-full bg-gradient-to-br from-surface-300 to-surface-200" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline">{post.category}</Badge>
                    <span className="text-xs text-ink-faint">{post.readTime}</span>
                  </div>
                  <h3 className="mt-2 font-display font-semibold text-ink transition-colors group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted line-clamp-2">{post.excerpt}</p>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </Section>
  )
}
