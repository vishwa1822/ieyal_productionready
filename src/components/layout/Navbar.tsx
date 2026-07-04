import { useState, useEffect, useRef } from 'react'
import { NavLink as RouterNavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, ChevronRight, ArrowLeft } from 'lucide-react'
import * as LucideIcons from 'lucide-react'
import { mainNavLinks } from '@/data/navigation'
import { Container, Button } from '@/components/ui'
import NavDropdown from './NavDropdown'
import { NavLink } from '@/types'
import { cn } from '@/lib/utils'

const renderIcon = (iconName?: string) => {
  if (!iconName) return null
  // @ts-ignore dynamic icon lookup
  const IconComponent = LucideIcons[iconName] || LucideIcons.HelpCircle
  return <IconComponent className="h-4 w-4 text-accent dark:text-slate-200" />
}

export default function Navbar() {
  const [openMobile, setOpenMobile] = useState(false)
  const [activeMobileLink, setActiveMobileLink] = useState<NavLink | null>(null)
  const [activeHoverLink, setActiveHoverLink] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpenMobile(false)
    setActiveMobileLink(null)
    setActiveHoverLink(null)
  }, [location.pathname])

  const handleMouseEnter = (label: string) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveHoverLink(label)
    }, 100) // 100ms hover-intent buffer
  }

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveHoverLink(null)
    }, 150) // 150ms hover tunnel exit buffer
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-all duration-300 bg-gradient-to-r from-[#8C1D40]/6 via-[#FCFBF8]/80 to-[#7562E0]/6 dark:via-slate-950/80 backdrop-blur-[32px] relative',
        scrolled
          ? 'shadow-[0_4px_25px_rgba(23,32,51,0.05)] border-b border-border/80'
          : 'shadow-[0_2px_10px_rgba(23,32,51,0.01)]'
      )}
    >
      {/* Bottom Gradient Border Line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-[#8C1D40]/20 via-border/60 to-[#7562E0]/20" />

      <Container className="relative z-10 flex h-[76px] items-center justify-between">
        {/* Brand Anchor */}
        <RouterNavLink to="/" className="group flex items-center gap-3 md:gap-4 shrink-0">
          <img
            src="/assets/ieyallogo.png"
            alt="iEYAL Solutions"
            className="h-10 sm:h-11 w-auto transition-opacity group-hover:opacity-85"
          />
          <div className="hidden xl:flex items-center gap-3">
            <div className="h-5 w-px bg-border" />
            <span className="text-[11px] font-semibold tracking-tight text-slate-500 dark:text-slate-400 max-w-[210px] leading-tight">
              Enterprise event-driven AI & automation architecture
            </span>
          </div>
        </RouterNavLink>

        {/* Desktop Navigation Tier */}
        <nav className="hidden items-center gap-3 lg:gap-4 xl:gap-5 lg:flex" aria-label="Main navigation">
          {mainNavLinks.map((link) => {
            const hasDropdown = Boolean(link.sections && link.sections.length > 0)
            const isOpen = activeHoverLink === link.label

            return (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => hasDropdown && handleMouseEnter(link.label)}
                onMouseLeave={() => hasDropdown && handleMouseLeave()}
              >
                {hasDropdown ? (
                  <button
                    onClick={() => setActiveHoverLink(isOpen ? null : link.label)}
                    aria-expanded={isOpen}
                    className={cn(
                      'group relative flex items-center gap-1.5 px-3 py-2 text-[15px] font-extrabold tracking-tight transition-colors duration-200 bg-transparent border-none shadow-none rounded-none',
                      isOpen
                        ? 'text-accent'
                        : 'text-slate-950 hover:text-accent'
                    )}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 transition-transform duration-300 text-slate-500 group-hover:text-accent',
                        isOpen && 'rotate-180 text-accent'
                      )}
                    />
                    <span
                      className={cn(
                        'absolute inset-x-3 -bottom-0.5 h-[2px] bg-accent transition-transform duration-250 ease-out scale-x-0 group-hover:scale-x-100 rounded-none',
                        isOpen && 'scale-x-100'
                      )}
                    />
                  </button>
                ) : (
                  <RouterNavLink
                    to={link.path}
                    className={({ isActive }) =>
                      cn(
                        'group relative flex items-center px-3 py-2 text-[15px] font-extrabold tracking-tight transition-colors duration-200 bg-transparent border-none shadow-none rounded-none',
                        isActive
                          ? 'text-accent'
                          : 'text-slate-950 hover:text-accent'
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{link.label}</span>
                        <span
                          className={cn(
                            'absolute inset-x-3 -bottom-0.5 h-[2px] bg-accent transition-transform duration-250 ease-out scale-x-0 group-hover:scale-x-100 rounded-none',
                            isActive && 'scale-x-100'
                          )}
                        />
                      </>
                    )}
                  </RouterNavLink>
                )}

                {/* Dropdown / Mega Menu Surface */}
                {hasDropdown && (
                  <NavDropdown
                    link={link}
                    isOpen={isOpen}
                    onMouseEnter={() => handleMouseEnter(link.label)}
                    onMouseLeave={() => handleMouseLeave()}
                  />
                )}
              </div>
            )
          })}
        </nav>

        {/* High-Intent Primary CTA Anchor */}
        <div className="hidden lg:block">
          <Button
            to="/contact"
            className="rounded-full px-6 py-2.5 text-xs font-semibold shadow-[0_4px_14px_0_rgba(0,0,0,0.08)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.12)] hover:scale-[1.03] transition-all duration-300 group"
            size="sm"
            magnetic
          >
            <span className="flex items-center gap-1.5">
              <span>Book a Demo</span>
              <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </Button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-50 text-ink shadow-sm transition-colors hover:bg-surface-100 lg:hidden dark:bg-slate-900 dark:text-white"
          aria-label={openMobile ? 'Close navigation' : 'Open navigation'}
          aria-expanded={openMobile}
          onClick={() => setOpenMobile((v) => !v)}
        >
          {openMobile ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      {/* Full-Screen Mobile Slide-Over Drawer with Stack-Based Drill-Down */}
      <AnimatePresence>
        {openMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[76px] z-50 flex flex-col bg-surface-50/98 backdrop-blur-3xl lg:hidden dark:bg-slate-950/98"
          >
            <div className="flex-1 overflow-y-auto px-6 py-6 pb-28">
              <AnimatePresence mode="wait">
                {!activeMobileLink ? (
                  /* Level 1: Master Categories */
                  <motion.div
                    key="mobile-root"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-2"
                  >
                    {mainNavLinks.map((link) => {
                      const hasSections = Boolean(link.sections && link.sections.length > 0)

                      return hasSections ? (
                        <button
                          key={link.label}
                          onClick={() => setActiveMobileLink(link)}
                          className="flex items-center justify-between rounded-2xl border border-border/40 bg-surface-100/60 px-5 py-4 text-left font-bold text-ink transition-colors active:bg-surface-200 dark:bg-slate-900/60 dark:text-white"
                        >
                          <span className="text-base">{link.label}</span>
                          <ChevronRight className="h-5 w-5 text-slate-400" />
                        </button>
                      ) : (
                        <RouterNavLink
                          key={link.label}
                          to={link.path}
                          onClick={() => setOpenMobile(false)}
                          className="flex items-center justify-between rounded-2xl border border-border/40 bg-surface-100/60 px-5 py-4 text-base font-bold text-ink transition-colors active:bg-surface-200 dark:bg-slate-900/60 dark:text-white"
                        >
                          <span>{link.label}</span>
                        </RouterNavLink>
                      )
                    })}
                  </motion.div>
                ) : (
                  /* Level 2: Drill-Down Sub-Menu */
                  <motion.div
                    key="mobile-child"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-6"
                  >
                    <button
                      onClick={() => setActiveMobileLink(null)}
                      className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:underline"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Back to Main Menu</span>
                    </button>

                    <div className="border-b border-border/60 pb-3">
                      <h3 className="text-xl font-extrabold text-ink dark:text-white">
                        {activeMobileLink.label}
                      </h3>
                    </div>

                    <div className="flex flex-col gap-6">
                      {activeMobileLink.sections?.map((section, idx) => (
                        <div key={idx} className="flex flex-col gap-3">
                          {section.title && (
                            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                              {section.title}
                            </span>
                          )}
                          <div className="flex flex-col gap-2">
                            {section.items.map((item) => (
                              <RouterNavLink
                                key={item.id}
                                to={item.path}
                                onClick={() => setOpenMobile(false)}
                                className="flex flex-col gap-1.5 rounded-xl border border-border/40 bg-surface-100/40 p-4 transition-colors active:bg-surface-200 dark:bg-slate-900/50"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    {item.icon && (
                                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-200/80 text-accent dark:bg-slate-800 dark:text-slate-200">
                                        {renderIcon(item.icon)}
                                      </div>
                                    )}
                                    <span className="font-bold text-ink dark:text-white truncate">
                                      {item.label}
                                    </span>
                                  </div>
                                  {item.badge && (
                                    <span className="shrink-0 rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-bold uppercase text-accent dark:text-slate-200">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                {item.description && (
                                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pl-10">
                                    {item.description}
                                  </p>
                                )}
                              </RouterNavLink>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {activeMobileLink.promoCard && (
                      <div className="rounded-2xl border border-accent/30 bg-accent/5 p-5">
                        <h4 className="font-bold text-ink dark:text-white text-sm mb-1">
                          {activeMobileLink.promoCard.title}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                          {activeMobileLink.promoCard.description}
                        </p>
                        <RouterNavLink
                          to={activeMobileLink.promoCard.ctaPath}
                          onClick={() => setOpenMobile(false)}
                          className="text-xs font-bold text-accent underline"
                        >
                          {activeMobileLink.promoCard.ctaLabel} →
                        </RouterNavLink>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Persistent Mobile Bottom Action Bar */}
            <div className="absolute bottom-0 left-0 right-0 border-t border-border bg-surface-50/95 p-4 backdrop-blur-xl dark:bg-slate-950/95">
              <Button
                to="/contact"
                size="sm"
                className="w-full justify-center rounded-full px-6 py-2.5 text-xs font-semibold shadow-[0_4px_14px_0_rgba(0,0,0,0.08)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.12)] transition-all duration-300 group"
                magnetic
                onClick={() => setOpenMobile(false)}
              >
                <span className="flex items-center justify-center gap-1.5">
                  <span>Book a Demo</span>
                  <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
