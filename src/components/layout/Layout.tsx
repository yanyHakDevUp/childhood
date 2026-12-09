import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <div className="relative z-10 flex min-h-screen flex-col">
      <a href="#main" className="sr-only z-[60] rounded-full bg-brown px-5 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4">រំលងទៅខ្លឹមសារ</a>
      <Navbar />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          id="main" tabIndex={-1} key={pathname} className="flex-1 outline-none"
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  )
}
