import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './Navbar'
import Footer from './Footer'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export default function MainLayout() {
  const { pathname } = useLocation()
  const reduced = useReducedMotion()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col bg-surface relative z-0">

      {/* Dynamic Glowing Mesh Background System */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#FCFBF8]">
        {/* Orb 1: Luxury Wine (Top-Left) */}
        <div className="absolute top-[-15%] left-[-15%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-br from-[#8C1D40]/24 via-[#8C1D40]/8 to-transparent blur-[100px] animate-orb-float-slow" />
        {/* Orb 2: Muted Violet (Top-Right - Opposite Side Contrast) */}
        <div className="absolute top-[-15%] right-[-15%] w-[52vw] h-[52vw] rounded-full bg-gradient-to-bl from-[#7562E0]/20 via-[#7562E0]/6 to-transparent blur-[95px] animate-orb-float-reverse" />
        {/* Orb 3: Champagne Gold (Bottom-Left) */}
        <div className="absolute bottom-[-15%] left-[-10%] w-[48vw] h-[48vw] rounded-full bg-gradient-to-tr from-[#E7C58A]/18 via-[#E7C58A]/5 to-transparent blur-[85px] animate-orb-float-medium" />
        {/* Orb 4: Soft Rose (Bottom-Right - Opposite Side Contrast) */}
        <div className="absolute bottom-[-15%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-tl from-[#C65D7B]/16 via-[#C65D7B]/5 to-transparent blur-[85px] animate-orb-float-fast" />

        {/* Paper Grain Overlay */}
        <div
          className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
          }}
        />
      </div>

      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
