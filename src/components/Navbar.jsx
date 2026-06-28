import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'El Doctor', href: '#doctor' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Ubicación', href: '#ubicacion' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-[100] transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(255,255,255,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(8,145,178,0.08)' : 'none',
          boxShadow: scrolled ? '0 2px 16px rgba(8,145,178,0.06)' : 'none',
        }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10 h-16 lg:h-[70px] flex items-center justify-between">

          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-2.5 cursor-pointer">
            <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
              style={{ background: 'linear-gradient(135deg, #0891B2, #22D3EE)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M12 2a5 5 0 0 1 5 5c0 2.8-1.5 5.3-3.5 7.8-.9 1.1-2 2.2-1.5 4.2.1.4-.1.8-.5 1-.4.2-.8.1-1.1-.2C9 18.1 7 14.5 7 7a5 5 0 0 1 5-5z" />
              </svg>
            </div>
            <div>
              <p className="font-display font-bold text-dental-dark text-sm leading-none">Dr. Andrés Vega</p>
              <p className="font-body text-primary text-[9px] tracking-wider uppercase leading-none mt-0.5">Odontología Estética</p>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV.map((n) => (
              <a key={n.label} href={n.href}
                className="font-display font-medium text-sm text-dental-gray hover:text-primary transition-colors duration-200 cursor-pointer">
                {n.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:+573172823206"
              className="font-display font-medium text-sm text-dental-gray hover:text-primary transition-colors duration-200 cursor-pointer">
              +57 317 282 3206
            </a>
            <a href="#cita" className="btn-primary text-sm px-5 py-2.5">
              Agendar Cita
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setOpen(!open)}
            className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 cursor-pointer"
            aria-label="Menú">
            <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 6 : 0 }} transition={{ duration: 0.25 }}
              className="block w-5 h-0.5" style={{ background: '#164E63' }} />
            <motion.span animate={{ opacity: open ? 0 : 1 }} transition={{ duration: 0.2 }}
              className="block w-5 h-0.5" style={{ background: '#164E63' }} />
            <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -6 : 0 }} transition={{ duration: 0.25 }}
              className="block w-5 h-0.5" style={{ background: '#164E63' }} />
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-16 left-0 right-0 z-[99] lg:hidden p-5 flex flex-col gap-4"
            style={{ background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(8,145,178,0.1)' }}>
            {NAV.map((n) => (
              <a key={n.label} href={n.href} onClick={() => setOpen(false)}
                className="font-display font-medium text-base text-dental-dark py-1 cursor-pointer">
                {n.label}
              </a>
            ))}
            <a href="#cita" onClick={() => setOpen(false)} className="btn-primary w-full justify-center mt-2">
              Agendar Cita
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
