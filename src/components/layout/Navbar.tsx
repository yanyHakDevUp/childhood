import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { SoundPanel } from '../audio/SoundPanel'
import { Logo } from './Logo'
import { navItems } from './nav'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const link = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-4 py-2 font-semibold transition-colors hover:bg-sun/70 ${isActive ? 'bg-brown text-paper hover:!bg-brown' : ''}`

  return (
    <header className="sticky top-0 z-40 border-b-[2.5px] border-brown bg-cream/95 backdrop-blur-[2px]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <Link to="/" className="rounded-xl" aria-label="កាលនៅក្មេង ទំព័រដើម"><Logo /></Link>
        <nav aria-label="ម៉ឺនុយមេ" className="hidden items-center gap-1 lg:flex">
          {navItems.map((n) => <NavLink key={n.to} to={n.to} end={n.end} className={link}>{n.label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-2">
          <SoundPanel />
          <button
            type="button" className="btn btn-sm btn-paper !h-11 !w-11 !p-0 lg:hidden" aria-expanded={open}
            aria-controls="mobile-menu" aria-label={open ? 'បិទម៉ឺនុយ' : 'បើកម៉ឺនុយ'} onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="ម៉ឺនុយទូរស័ព្ទ" className="border-t-2 border-brown/30 bg-paper px-4 py-3 lg:hidden">
          <ul className="mx-auto flex max-w-xl flex-col gap-2">
            {navItems.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} end={n.end} className={({ isActive }) => `flex min-h-14 items-center rounded-2xl border-2 border-brown px-5 text-lg font-bold ${isActive ? 'bg-brown text-paper' : 'bg-cream active:bg-sun'}`}>
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
