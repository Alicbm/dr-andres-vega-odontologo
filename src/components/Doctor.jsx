import { useRef, useEffect } from 'react'
import { motion, useInView, useMotionValue, animate } from 'framer-motion'
import image from '../images/dr_andres_vega_2.jpg'

function AnimatedNumber({ to, suffix = '', duration = 2 }) {
  const ref = useRef(null)
  const val = useMotionValue(0)
  const hasRun = useRef(false)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  useEffect(() => {
    if (inView && !hasRun.current) {
      hasRun.current = true
      const ctrl = animate(val, to, {
        duration, ease: 'easeOut',
        onUpdate: (v) => { if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}` },
      })
      return ctrl.stop
    }
  }, [inView, to, suffix, duration, val])
  return <span ref={ref}>0{suffix}</span>
}

const pillars = [
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
    title: 'Seguridad & Esterilización',
    desc: 'Protocolos de esterilización nivel hospitalario. Cada instrumento es autoclavado y verificado antes de cada procedimiento.',
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3" /><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" /></svg>,
    title: 'Tecnología de Vanguardia',
    desc: 'Rayos X digital, escáneres intraorales 3D, blanqueamiento LED y sistemas de alineación invisible de última generación.',
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
    title: 'Atención Personalizada',
    desc: 'Cada plan de tratamiento se diseña exclusivamente para ti. Sin protocolos genéricos, solo soluciones a tu medida.',
  },
]

const certifications = [
  'Miembro ADA — American Dental Association',
  'Certificación Internacional en Implantología (ITI)',
  'Invisalign Certified Provider',
  'Certificación en Blanqueamiento Zoom!',
]

export default function Doctor() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="doctor" ref={ref} className="relative py-20 lg:py-28 overflow-hidden" style={{ background: '#FFFFFF' }}>

      <div className="divider-blue absolute top-0 left-0 right-0" />
      <div className="noise-dental absolute inset-0" />

      {/* Decorative bg text */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none overflow-hidden">
        <motion.span initial={{ opacity: 0, x: 60 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-bold text-primary"
          style={{ fontSize: 'clamp(8rem, 18vw, 18rem)', opacity: 0.03, letterSpacing: '-0.06em', lineHeight: 1 }}>
          DR
        </motion.span>
      </div>

      <div className="relative max-w-7xl mx-auto px-5 lg:px-10">

        {/* Section label */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
          className="flex items-center gap-3 mb-10">
          <div className="w-8 h-0.5 rounded-full" style={{ background: '#0891B2' }} />
          <span className="label-tag">El especialista</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-16">

          {/* Image side */}
          <motion.div initial={{ opacity: 0, x: -32 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative">
            <div className="relative" style={{ aspectRatio: '4/5' }}>

              {/* Main image */}
              <motion.img
                src={image}
                alt="Dr. Andrés Vega en consulta"
                loading="lazy"
                className="w-full h-full object-cover rounded-3xl"
                initial={{ scale: 1.04 }} animate={inView ? { scale: 1 } : { scale: 1.04 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                style={{ boxShadow: '0 20px 60px rgba(8,145,178,0.12)' }}
              />

              {/* Blue border offset */}
              <div className="absolute -bottom-3 -right-3 rounded-3xl pointer-events-none"
                style={{ inset: 0, border: '2px solid rgba(8,145,178,0.2)', borderRadius: '24px', transform: 'translate(10px, 10px)', zIndex: -1 }} />

              {/* Floating name card */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="absolute bottom-6 left-6 right-6 card-dental p-4">
                <p className="font-display font-bold text-dental-dark text-base">Dr. Andrés Vega Gómez</p>
                <p className="font-body text-primary text-sm mt-0.5">Odontólogo Especialista</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {['Ortodoncia', 'Rehabilitación Oral', 'Implantología'].map((t) => (
                    <span key={t} className="font-display font-medium text-[10px] px-2 py-1 rounded-full"
                      style={{ background: 'rgba(8,145,178,0.08)', color: '#0891B2', border: '1px solid rgba(8,145,178,0.15)' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Text side */}
          <div>
            <div style={{ overflow: 'hidden' }}>
              <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold text-dental-dark leading-none"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}>
                Conoce a tu
              </motion.h2>
            </div>
            <div style={{ overflow: 'hidden' }}>
              <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold leading-none mb-6"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', letterSpacing: '-0.02em', color: '#0891B2' }}>
                especialista
              </motion.h2>
            </div>

            <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.35, duration: 0.7 }}
              className="font-body text-dental-gray text-base leading-relaxed mb-6 max-w-lg">
              El Dr. Andrés Vega Gómez es odontólogo egresado de la Universidad Nacional de Colombia con especialización en Ortodoncia Clínica de la Pontificia Universidad Javeriana. Durante 15 años ha dedicado su carrera a transformar sonrisas con una combinación única de precisión clínica y trato humano excepcional.
            </motion.p>

            <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.45, duration: 0.7 }}
              className="font-body text-dental-gray text-base leading-relaxed mb-8 max-w-lg">
              Su enfoque va más allá del tratamiento: escucha, planifica y acompaña a cada paciente durante todo el proceso, garantizando resultados estéticos y funcionales duraderos.
            </motion.p>

            {/* Certifications */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col gap-2 mb-8">
              {certifications.map((c, i) => (
                <motion.div key={c} initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.55 + i * 0.07, duration: 0.5 }}
                  className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(5,150,105,0.1)', border: '1px solid rgba(5,150,105,0.2)' }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span className="font-body text-dental-dark text-sm">{c}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.a href="#cita" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.85, duration: 0.6 }}
              className="btn-primary self-start inline-flex">
              Consultar con el Dr. Vega
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </motion.a>
          </div>
        </div>

        {/* Stats row */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5, duration: 0.7 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {[
            { to: 2400, suffix: '+', label: 'Pacientes satisfechos' },
            { to: 15, suffix: ' años', label: 'De experiencia clínica' },
            { to: 5200, suffix: '+', label: 'Procedimientos exitosos' },
            { to: 312, suffix: '', label: 'Reseñas 5 estrellas' },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.55 + i * 0.08, duration: 0.6 }}
              className="card-dental p-6 text-center">
              <p className="font-display font-bold text-primary leading-none mb-2"
                style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>
                <AnimatedNumber to={s.to} suffix={s.suffix} />
              </p>
              <p className="font-body text-dental-gray text-sm leading-tight">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {pillars.map((p, i) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.65 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="card-dental p-6 group hover:shadow-hover transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-colors duration-300"
                style={{ background: 'rgba(8,145,178,0.08)', color: '#0891B2' }}>
                {p.icon}
              </div>
              <h3 className="font-display font-semibold text-dental-dark text-base mb-2">{p.title}</h3>
              <p className="font-body text-dental-gray text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
