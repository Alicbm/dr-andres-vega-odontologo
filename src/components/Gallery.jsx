import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

import ortodonciaAntes from '../images/ortodoncia_antes.jpg'
import ortodonciaDespues from '../images/ortodoncia_despues.jpg'

import carillaAntes from '../images/carillas_antes.jpg'
import carillaDespues from '../images/carillas_despues.jpg'

import implanteAntes from '../images/implante_antes.jpg'
import implanteDespues from '../images/implante_despues.jpg'

import rehabilitacionAntes from '../images/rehabilitacion_antes.jpg'
import rehabilitacionDespues from '../images/rehabilitacion_despues.jpg'

const cases = [
  {
    id: 1, label: 'Ortodoncia + Blanqueamiento',
    duration: '18 meses',
    before: ortodonciaAntes,
    after: ortodonciaDespues,
    desc: 'Corrección de apiñamiento severo e incisivos girados. Blanqueamiento post-ortodoncia con sistema Zoom!',
    tag: 'Ortodoncia',
    color: '#0891B2',
  },
  {
    id: 2, label: 'Carillas de Porcelana',
    duration: '3 semanas',
    before: carillaAntes,
    after: carillaDespues,
    desc: '8 carillas de porcelana feldespática para corregir forma, color y proporciones. Resultado natural e inmediato.',
    tag: 'Estética',
    color: '#8B5CF6',
  },
  {
    id: 3, label: 'Implante Dental',
    duration: '4 meses',
    before: implanteAntes,
    after: implanteDespues,
    desc: 'Reemplazo de pieza perdida con implante de titanio y corona de zirconio. Función y estética restauradas al 100%.',
    tag: 'Implante',
    color: '#059669',
  },
  {
    id: 4, label: 'Rehabilitación Completa',
    duration: '6 meses',
    before: rehabilitacionAntes,
    after:rehabilitacionDespues,
    desc: 'Plan de rehabilitación oral completa: periodoncia, múltiples implantes y prótesis fija en ambas arcadas.',
    tag: 'Rehabilitación',
    color: '#F59E0B',
  },
]

function CaseCard({ c, delay, inView }) {
  const [side, setSide] = useState('after')

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="card-dental overflow-hidden group">

      {/* Image area */}
      <div className="relative" style={{ aspectRatio: '4/3', background: '#E0F2FE' }}>
        <AnimatePresence mode="wait">
          <motion.img
            key={side}
            src={side === 'after' ? c.after : c.before}
            alt={`${c.label} — ${side === 'after' ? 'Después' : 'Antes'}`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          />
        </AnimatePresence>

        {/* Before/After toggle */}
        <div className="absolute top-3 left-3 flex rounded-full overflow-hidden"
          style={{ border: '1px solid rgba(255,255,255,0.4)', backdropFilter: 'blur(8px)' }}>
          {['before', 'after'].map((s) => (
            <button key={s} onClick={() => setSide(s)}
              className="px-3 py-1.5 font-display font-semibold text-[10px] uppercase tracking-wider cursor-pointer transition-all duration-200"
              style={{
                background: side === s ? c.color : 'rgba(255,255,255,0.7)',
                color: side === s ? '#fff' : '#64748B',
              }}>
              {s === 'before' ? 'Antes' : 'Después'}
            </button>
          ))}
        </div>

        {/* Tag */}
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full font-display font-semibold text-[10px] uppercase tracking-wider"
          style={{ background: 'rgba(255,255,255,0.9)', color: c.color, backdropFilter: 'blur(8px)' }}>
          {c.tag}
        </div>

        {/* Duration badge */}
        <div className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-full font-body text-[10px] font-medium"
          style={{ background: 'rgba(255,255,255,0.9)', color: '#64748B', backdropFilter: 'blur(8px)' }}>
          ⏱ {c.duration}
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-display font-semibold text-dental-dark text-base mb-1">{c.label}</h3>
        <p className="font-body text-dental-gray text-sm leading-relaxed">{c.desc}</p>
      </div>
    </motion.div>
  )
}

export default function Gallery() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="casos" ref={ref} className="relative py-20 lg:py-28" style={{ background: '#F0FAFB' }}>

      <div className="divider-blue absolute top-0 left-0 right-0" />
      <div className="noise-dental absolute inset-0 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-10">

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
              className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 rounded-full" style={{ background: '#0891B2' }} />
              <span className="label-tag">Casos de éxito</span>
            </motion.div>
            <div style={{ overflow: 'hidden' }}>
              <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold text-dental-dark leading-none"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}>
                Transformaciones
              </motion.h2>
            </div>
            <div style={{ overflow: 'hidden' }}>
              <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold leading-none"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', letterSpacing: '-0.02em', color: '#0891B2' }}>
                reales
              </motion.h2>
            </div>
          </div>
          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4, duration: 0.7 }}
            className="font-body text-dental-gray text-sm leading-relaxed max-w-xs lg:text-right">
            Alterna entre "Antes" y "Después" en cada caso para ver la transformación completa.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cases.map((c, i) => (
            <CaseCard key={c.id} c={c} delay={0.2 + i * 0.1} inView={inView} />
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.8, duration: 0.7 }}
          className="mt-8 text-center">
          <p className="font-body text-dental-gray text-sm mb-4">
            Estos son casos reales de pacientes que autorizaron mostrar sus resultados. Los resultados individuales pueden variar.
          </p>
          <a href="https://wa.me/573172823206?text=Hola%20Dr.%20Vega!%20Me%20gustaría%20ver%20más%20casos%20antes%2Fdespués%20y%20consultar%20mi%20caso."
            target="_blank" rel="noopener noreferrer" className="btn-outline inline-flex">
            Ver más casos en Instagram
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
