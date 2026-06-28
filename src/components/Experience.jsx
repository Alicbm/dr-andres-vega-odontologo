import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const timeline = [
  {
    year: '2024',
    type: 'award',
    title: 'Premio Mejor Especialista Odontológico',
    org: 'Colegio Odontológico Colombiano — Regional Atlántico',
    desc: 'Reconocimiento por excelencia clínica y contribución al avance de la odontología estética en la región Caribe.',
    color: '#F59E0B',
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" /></svg>,
  },
  {
    year: '2022',
    type: 'cert',
    title: 'Invisalign Certified Provider — Diamond Level',
    org: 'Align Technology, Orlando (EE.UU.)',
    desc: 'Certificación de alto nivel en sistemas de alineación invisible, reconocida en más de 100 países. Menos del 1% de los ortodoncistas alcanzan nivel Diamond.',
    color: '#0891B2',
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
  },
  {
    year: '2019',
    type: 'cert',
    title: 'Certificación Internacional en Implantología (ITI)',
    org: 'Instituto Internacional de Implantología Tisular — Zurich',
    desc: 'Formación avanzada en protocolos de colocación de implantes de carga inmediata y regeneración ósea guiada con los máximos estándares mundiales.',
    color: '#059669',
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>,
  },
  {
    year: '2015',
    type: 'practice',
    title: 'Fundación del consultorio propio',
    org: 'Barranquilla, Colombia',
    desc: 'Apertura de consultorio especializado de odontología estética y rehabilitación oral en el norte de Barranquilla, con tecnología de vanguardia desde el primer día.',
    color: '#8B5CF6',
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>,
  },
  {
    year: '2012',
    type: 'education',
    title: 'Especialización en Ortodoncia Clínica',
    org: 'Pontificia Universidad Javeriana — Bogotá',
    desc: 'Posgrado en Ortodoncia con énfasis en biomecánica, técnica MBT y tratamientos combinados quirúrgico-ortodónticos. Graduado con distinción.',
    color: '#0891B2',
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>,
  },
  {
    year: '2009',
    type: 'education',
    title: 'Título de Odontología General',
    org: 'Universidad Nacional de Colombia — Bogotá',
    desc: 'Formación de pregrado con énfasis clínico. Proyecto de grado sobre técnicas de blanqueamiento en dientes vitales: calificado con distinción Meritoria.',
    color: '#164E63',
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>,
  },
]

const TYPE_LABELS = {
  education: 'Formación',
  cert: 'Certificación',
  award: 'Reconocimiento',
  practice: 'Trayectoria',
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="experiencia" ref={ref} className="relative py-20 lg:py-28 overflow-hidden" style={{ background: '#FFFFFF' }}>

      <div className="divider-blue absolute top-0 left-0 right-0" />
      <div className="noise-dental absolute inset-0 pointer-events-none" />

      {/* Decorative bg text */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none select-none overflow-hidden">
        <span className="font-display font-bold text-primary"
          style={{ fontSize: 'clamp(8rem, 18vw, 18rem)', opacity: 0.03, letterSpacing: '-0.06em', lineHeight: 1 }}>
          EXP
        </span>
      </div>

      <div className="relative max-w-5xl mx-auto px-5 lg:px-10">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
          className="flex items-center gap-3 mb-4">
          <div className="w-8 h-0.5 rounded-full" style={{ background: '#0891B2' }} />
          <span className="label-tag">Trayectoria académica y profesional</span>
        </motion.div>

        <div className="mb-12">
          <div style={{ overflow: 'hidden' }}>
            <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold text-dental-dark leading-none"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}>
              Estudios &
            </motion.h2>
          </div>
          <div style={{ overflow: 'hidden' }}>
            <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold leading-none"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', letterSpacing: '-0.02em', color: '#0891B2' }}>
              Experiencia
            </motion.h2>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }} animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-[26px] lg:left-1/2 top-0 bottom-0 w-0.5 origin-top"
            style={{ background: 'linear-gradient(to bottom, #0891B2, #22D3EE, rgba(34,211,238,0.1))' }}
          />

          <div className="flex flex-col gap-8">
            {timeline.map((item, i) => {
              const isLeft = i % 2 === 0
              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: isLeft ? -32 : 32 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex items-start gap-6 lg:gap-0"
                  style={{ paddingLeft: '60px', '@media (min-width: 1024px)': { paddingLeft: 0 } }}
                >
                  {/* Year node — centered on line */}
                  <div className="absolute left-0 lg:left-1/2 lg:-translate-x-1/2 w-[52px] h-[52px] rounded-full flex items-center justify-center z-10"
                    style={{ background: '#FFFFFF', border: `2px solid ${item.color}`, boxShadow: `0 0 0 4px ${item.color}15` }}>
                    <div style={{ color: item.color }}>{item.icon}</div>
                  </div>

                  {/* Card */}
                  <div className={`lg:w-5/12 card-dental p-5 hover:shadow-hover transition-all duration-300 hover:-translate-y-0.5 ${isLeft ? 'lg:mr-auto lg:pr-16' : 'lg:ml-auto lg:pl-16 lg:ml-[50%]'}`}>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <span className="font-display font-semibold text-xs uppercase tracking-wider px-2.5 py-1 rounded-full"
                          style={{ background: `${item.color}10`, color: item.color }}>
                          {TYPE_LABELS[item.type]}
                        </span>
                        <p className="font-display font-bold text-primary text-lg mt-2 leading-none">{item.year}</p>
                      </div>
                    </div>
                    <h3 className="font-display font-semibold text-dental-dark text-base leading-snug mb-1">{item.title}</h3>
                    <p className="font-body text-primary text-sm font-medium mb-2">{item.org}</p>
                    <p className="font-body text-dental-gray text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
