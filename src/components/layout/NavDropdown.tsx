import { NavLink as RouterNavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import * as LucideIcons from 'lucide-react'
import { NavLink, NavBadgeType, NavSubItem } from '@/types'
import { cn } from '@/lib/utils'

interface NavDropdownProps {
  link: NavLink
  isOpen: boolean
  onMouseEnter: () => void
  onMouseLeave: () => void
}

const renderIcon = (iconName?: string, isFeatured = false) => {
  if (!iconName) return null
  // @ts-ignore dynamic icon lookup
  const IconComponent = LucideIcons[iconName] || LucideIcons.HelpCircle
  return (
    <IconComponent
      className={cn(
        'transition-transform duration-300 group-hover:scale-110 text-accent group-hover:text-white',
        isFeatured ? 'h-6 w-6' : 'h-5 w-5'
      )}
    />
  )
}

const Badge = ({ type }: { type?: NavBadgeType }) => {
  if (!type) return null

  const badgeStyles: Record<NavBadgeType, string> = {
    Live: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/30',
    Beta: 'bg-purple-500/10 text-purple-700 border-purple-500/30',
    New: 'bg-blue-500/10 text-blue-700 border-blue-500/30',
    Enterprise: 'bg-amber-500/10 text-amber-700 border-amber-500/30',
  }

  const indicatorColors: Record<NavBadgeType, string> = {
    Live: 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]',
    Beta: 'bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]',
    New: 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]',
    Enterprise: 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)]',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider',
        badgeStyles[type] || badgeStyles.New
      )}
    >
      {type === 'Live' ? (
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
        </span>
      ) : (
        <span className={cn('h-1.5 w-1.5 rounded-full', indicatorColors[type] || indicatorColors.New)} />
      )}
      {type}
    </span>
  )
}

const DropdownItemView = ({ item, isCompact = false, isFeatured = false }: { item: NavSubItem; isCompact?: boolean; isFeatured?: boolean }) => {
  return (
    <RouterNavLink
      to={item.path}
      className={cn(
        'group relative flex items-start gap-3.5 rounded-2xl transition-all duration-300 border border-transparent bg-transparent hover:bg-accent/[0.06] hover:border-accent/20 hover:backdrop-blur-[100px] hover:scale-[1.01] hover:-translate-y-0.5 active:scale-[0.99] active:translate-y-0',
        isFeatured
          ? 'p-5 bg-accent/[0.02] border-accent/10 hover:bg-accent/[0.04] hover:border-accent/25 hover:shadow-md'
          : isCompact
            ? 'py-3 px-3.5'
            : 'p-3.5'
      )}
    >
      <div
        className={cn(
          'flex shrink-0 items-center justify-center rounded-xl bg-surface-200/80 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-white group-hover:shadow-md group-hover:shadow-accent/20',
          isFeatured ? 'h-12 w-12' : 'h-10 w-10'
        )}
      >
        {renderIcon(item.icon, isFeatured)}
      </div>
      <div className="flex flex-1 flex-col gap-0.5 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className={cn(
            'font-bold text-slate-950 transition-colors group-hover:text-accent truncate',
            isFeatured ? 'text-base font-extrabold' : 'text-sm'
          )}>
            {item.label}
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            <Badge type={item.badge} />
            <LucideIcons.ArrowRight className="h-4 w-4 text-slate-400 opacity-60 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-accent" />
          </div>
        </div>
        {item.description && (
          <p className={cn(
            'leading-relaxed text-slate-600 group-hover:text-slate-900 transition-colors font-medium',
            isFeatured ? 'text-sm line-clamp-3 mt-0.5' : 'text-xs line-clamp-2'
          )}>
            {item.description}
          </p>
        )}
      </div>
    </RouterNavLink>
  )
}

const PromoCardView = ({ promoCard }: { promoCard: NonNullable<NavLink['promoCard']> }) => {
  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/60 bg-white/50 p-5 shadow-sm backdrop-blur-[24px] group/card hover:bg-white/80 hover:backdrop-blur-[100px] hover:border-accent/30 transition-all duration-300">
      <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-accent/10 blur-2xl group-hover/card:bg-accent/20 transition-all duration-500" />
      <div className="relative z-10 flex flex-col gap-3">
        {promoCard.badge && (
          <span className="w-fit rounded-full bg-accent/10 border border-accent/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent">
            {promoCard.badge}
          </span>
        )}
        <h4 className="text-sm font-extrabold text-slate-950 tracking-tight">
          {promoCard.title}
        </h4>
        <p className="text-xs font-medium leading-relaxed text-slate-600">
          {promoCard.description}
        </p>
      </div>
      <div className="relative z-10 mt-5 pt-4 border-t border-slate-100">
        <RouterNavLink
          to={promoCard.ctaPath}
          className="group/cta inline-flex items-center justify-between w-full rounded-xl bg-accent px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all duration-300 hover:bg-accent-hover hover:shadow-md hover:shadow-accent/20"
        >
          <span>{promoCard.ctaLabel}</span>
          <LucideIcons.ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-1" />
        </RouterNavLink>
      </div>
    </div>
  )
}

const ProductEcosystemPanel = () => {
  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/60 bg-white/50 p-5 shadow-sm backdrop-blur-[24px] group/card hover:bg-white/80 hover:backdrop-blur-[100px] transition-all duration-300">
      {/* Decorative gradient glow elements */}
      <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-accent/5 blur-2xl transition-all duration-500" />
      <div className="absolute -left-10 -bottom-10 h-36 w-36 rounded-full bg-[#7562E0]/5 blur-2xl transition-all duration-500" />

      <div className="relative z-10 flex flex-col gap-2">
        <h4 className="text-xs font-extrabold uppercase tracking-widest bg-gradient-to-r from-accent via-[#A62B50] to-[#7562E0] bg-clip-text text-transparent dark:from-accent-400 dark:via-pink-400 dark:to-purple-400">
          Ecosystem
        </h4>
        <h3 className="text-base font-extrabold text-slate-950 tracking-tight leading-snug">
          One Platform.<br />Four Powerful Products.
        </h3>
        <p className="text-[11px] font-medium leading-relaxed text-slate-600 mt-1">
          The iEYAL ecosystem unifies customer engagement, commerce, loyalty, and team operations into a single WhatsApp-first platform designed for growing businesses.
        </p>
      </div>

      {/* Minimal Ecosystem Visualization */}
      <div className="relative z-10 mt-4 mb-2 flex items-center justify-center bg-slate-50/40 rounded-xl border border-slate-100 p-2">
        <svg width="100%" height="160" viewBox="0 0 280 180" className="text-slate-400">
          {/* Connection Lines */}
          <line x1="140" y1="30" x2="70" y2="80" stroke="currentColor" strokeWidth="1" strokeOpacity="0.15" />
          <line x1="140" y1="30" x2="210" y2="80" stroke="currentColor" strokeWidth="1" strokeOpacity="0.15" />
          <line x1="140" y1="30" x2="70" y2="140" stroke="currentColor" strokeWidth="1" strokeOpacity="0.15" />
          <line x1="140" y1="30" x2="210" y2="140" stroke="currentColor" strokeWidth="1" strokeOpacity="0.15" />

          <line x1="70" y1="80" x2="210" y2="80" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.1" strokeDasharray="2 2" />
          <line x1="70" y1="80" x2="70" y2="140" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.1" strokeDasharray="2 2" />
          <line x1="70" y1="80" x2="210" y2="140" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.1" strokeDasharray="2 2" />
          <line x1="210" y1="80" x2="70" y2="140" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.1" strokeDasharray="2 2" />
          <line x1="210" y1="80" x2="210" y2="140" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.1" strokeDasharray="2 2" />
          <line x1="70" y1="140" x2="210" y2="140" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.1" strokeDasharray="2 2" />

          {/* iEYAL Center Node */}
          <circle cx="140" cy="30" r="10" fill="#8C1D40" fillOpacity="0.08" />
          <circle cx="140" cy="30" r="5" fill="#8C1D40" />

          {/* Product Nodes */}
          <circle cx="70" cy="80" r="4" fill="#8C1D40" />
          <circle cx="210" cy="80" r="4" fill="#8C1D40" />
          <circle cx="70" cy="140" r="4" fill="#8C1D40" />
          <circle cx="210" cy="140" r="4" fill="#8C1D40" />

          {/* Text Labels */}
          <text x="140" y="16" textAnchor="middle" className="text-[10px] font-bold fill-slate-700 tracking-wider">iEYAL</text>

          <text x="56" y="84" textAnchor="end" className="text-[9px] font-semibold fill-slate-600">Ownchat</text>
          <text x="224" y="84" textAnchor="start" className="text-[9px] font-semibold fill-slate-600">Owncart</text>

          <text x="56" y="144" textAnchor="end" className="text-[9px] font-semibold fill-slate-600">OwnRewards</text>
          <text x="224" y="144" textAnchor="start" className="text-[9px] font-semibold fill-slate-600">OwnTask</text>
        </svg>
      </div>
    </div>
  )
}

const FooterActionView = ({ footerAction }: { footerAction: NonNullable<NavLink['footerAction']> }) => {
  return (
    <div className="mt-6 -mx-6 -mb-6 flex items-center justify-between border-t border-slate-100 bg-slate-50/50 px-6 py-4 backdrop-blur-[20px] transition-colors hover:bg-slate-100/90 hover:backdrop-blur-[100px]">
      <RouterNavLink
        to={footerAction.path}
        className="group/footer flex items-center gap-2 text-xs font-extrabold text-slate-900 transition-colors hover:text-accent w-full justify-between"
      >
        <span>{footerAction.label}</span>
        <LucideIcons.ArrowRight className="h-4 w-4 text-slate-400 transition-all duration-300 group-hover/footer:translate-x-1 group-hover/footer:text-accent" />
      </RouterNavLink>
    </div>
  )
}

export default function NavDropdown({ link, isOpen, onMouseEnter, onMouseLeave }: NavDropdownProps) {
  const getDropdownWidth = () => {
    if (link.type === 'mega-products') return 'w-[940px] max-w-[calc(100vw-2rem)]'
    return 'w-[400px] max-w-[calc(100vw-2rem)]'
  }

  const isMegaProducts = link.type === 'mega-products'
  const isCompact = link.type !== 'mega-products'

  return (
    <div
      className={cn(
        "absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2.5",
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      )}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              'overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-xl backdrop-blur-[64px] transition-all duration-300 hover:bg-white/95 hover:backdrop-blur-[100px]',
              getDropdownWidth()
            )}
          >
            <div
              className={cn(
                'grid gap-6',
                isMegaProducts ? 'grid-cols-1 lg:grid-cols-3' : 'grid-cols-1'
              )}
            >
              {/* Sections Column(s) */}
              <div
                className={cn(
                  'grid gap-6',
                  isMegaProducts
                    ? 'col-span-1 lg:col-span-2 grid-cols-1 sm:grid-cols-2'
                    : 'grid-cols-1 gap-2'
                )}
              >
                {link.sections?.map((section, sIdx) => {
                  const isCustomerEngagement = section.title === 'Customer Engagement'
                  return (
                    <div key={sIdx} className="flex flex-col gap-2.5">
                      {section.title && (
                        <div className="px-3 text-xs font-extrabold uppercase tracking-widest bg-gradient-to-r from-accent via-[#A62B50] to-[#7562E0] bg-clip-text text-transparent dark:from-accent-400 dark:via-pink-400 dark:to-purple-400">
                          {section.title}
                        </div>
                      )}
                      <div className="flex flex-col gap-1">
                        {section.items.map((item) => (
                          <DropdownItemView
                            key={item.id}
                            item={item}
                            isCompact={isCompact}
                            isFeatured={isMegaProducts && isCustomerEngagement}
                          />
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Promotional Card or Ecosystem Panel */}
              {isMegaProducts ? (
                <ProductEcosystemPanel />
              ) : (
                link.promoCard && <PromoCardView promoCard={link.promoCard} />
              )}
            </div>

            {/* Footer Action Bar */}
            {link.footerAction && <FooterActionView footerAction={link.footerAction} />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
