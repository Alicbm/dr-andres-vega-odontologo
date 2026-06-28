import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const INFO = [
  {
    label: 'Dirección',
    title: 'Visítanos',
    lines: ['Calle 93 #49-30, Piso 2', 'Edificio Buenavista, Consultorio 204', 'Barranquilla, Colombia'],
    accent: '#0891B2',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>,
    cta: { label: 'Cómo llegar', href: 'https://maps.google.com/?q=Calle+93+%2349-30+Barranquilla+Colombia' },
  },
  {
    label: 'Horarios',
    title: 'Disponibilidad',
    lines: ['Lun – Vie: 8:00am – 6:00pm', 'Sábados: 8:00am – 1:00pm', 'Domingos y festivos: Cerrado'],
    accent: '#059669',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>,
    cta: null,
  },
  {
    label: 'Contacto',
    title: 'Escríbenos',
    lines: ['+57 317 282 3206', 'alicbarandicamejia@gmail.com', '@drandresvega'],
    accent: '#8B5CF6',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.9 12.82 19.79 19.79 0 0 1 1.87 4.3 2 2 0 0 1 3.84 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.98-.98a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>,
    cta: { label: 'WhatsApp', href: 'https://wa.me/573172823206?text=Hola%20Dr.%20Vega!%20Me%20interesa%20agendar%20una%20cita.' },
  },
]

export default function Location() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="ubicacion" ref={ref} className="relative" style={{ minHeight: '620px' }}>

      {/* Full-bleed map */}
      <div className="absolute inset-0 overflow-hidden">
        <iframe
          title="Consultorio Dr. Andrés Vega — Barranquilla"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63068.56!2d-74.8361!3d11.0041!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8ef42e3d29cd34cd%3A0x3e3b9c1de6e6e7e8!2sBarranquilla%2C%20Colombia!5e0!3m2!1ses!2sco!4v1700000000000"
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={{ filter: 'saturate(0.3) brightness(0.7) hue-rotate(180deg)', position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        />
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, rgba(240,250,251,0.5) 0%, rgba(240,250,251,0.15) 50%, rgba(240,250,251,0.85) 100%)' }} />
      </div>

      <div className="absolute top-0 left-0 right-0 h-0.5 z-10 divider-blue" />

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-[620px]">

        {/* Header */}
        <div className="max-w-7xl mx-auto w-full px-5 lg:px-10 pt-16 lg:pt-20 pb-10">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
            className="flex items-center gap-3 mb-4">
            <div className="w-8 h-0.5 rounded-full" style={{ background: '#0891B2' }} />
            <span className="label-tag">Ubicación</span>
          </motion.div>
          <div style={{ overflow: 'hidden' }}>
            <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold text-dental-dark leading-none"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}>
              Encuéntranos en
            </motion.h2>
          </div>
          <div style={{ overflow: 'hidden' }}>
            <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold leading-none"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', letterSpacing: '-0.02em', color: '#0891B2' }}>
              Barranquilla
            </motion.h2>
          </div>

          <motion.a
            initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.4, duration: 0.6 }}
            href="https://maps.google.com/?q=Calle+93+%2349-30+Barranquilla+Colombia"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 mt-5 px-5 py-2.5 font-display font-semibold text-xs uppercase tracking-wider cursor-pointer rounded-full group transition-all duration-200"
            style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(10px)', border: '1px solid rgba(8,145,178,0.2)', color: '#0891B2', letterSpacing: '0.1em' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
            </svg>
            Ver en Google Maps
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              className="group-hover:translate-x-0.5 transition-transform duration-200">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </motion.a>
        </div>

        <div className="flex-1" />

        {/* Floating info cards */}
        <div className="max-w-7xl mx-auto w-full px-5 lg:px-10 pb-14 lg:pb-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {INFO.map((card, i) => (
              <motion.div key={card.label}
                initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="p-6 flex flex-col gap-4 rounded-2xl"
                style={{
                  background: 'rgba(255,255,255,0.88)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: `1px solid ${card.accent}20`,
                  borderTop: `2.5px solid ${card.accent}`,
                  boxShadow: '0 8px 32px rgba(8,145,178,0.08)',
                }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${card.accent}10`, border: `1px solid ${card.accent}25`, color: card.accent }}>
                    {card.icon}
                  </div>
                  <div>
                    <p className="font-display font-semibold text-[9px] uppercase tracking-widest" style={{ color: card.accent, letterSpacing: '0.18em' }}>{card.label}</p>
                    <p className="font-display font-bold text-dental-dark text-sm mt-0.5">{card.title}</p>
                  </div>
                </div>
                <div className="h-px" style={{ background: `${card.accent}15` }} />
                <ul className="flex flex-col gap-1.5">
                  {card.lines.map((l) => (
                    <li key={l} className="flex items-start gap-2 font-body text-dental-gray text-sm">
                      <span className="w-1 h-1 rounded-full shrink-0 mt-1.5" style={{ background: card.accent }} />
                      {l}
                    </li>
                  ))}
                </ul>
                {card.cta && (
                  <motion.a href={card.cta.href} target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl font-display font-semibold text-xs uppercase tracking-wider cursor-pointer text-white"
                    style={{ background: card.accent, letterSpacing: '0.1em' }}>
                    {card.cta.label}
                  </motion.a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
