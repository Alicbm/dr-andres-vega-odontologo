import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import image from '../images/dr_andres_vega_1.jpg'

const stats = [
  { value: '2.400+', label: 'Pacientes', sub: 'atendidos' },
  { value: '15', label: 'Años', sub: 'de experiencia' },
  { value: '5.200+', label: 'Procedimientos', sub: 'realizados' },
  { value: '4.9★', label: 'Valoración', sub: 'Google Reviews' },
]

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

  return (
    <section id="inicio" ref={ref} className="relative h-dvh overflow-hidden flex flex-col" style={{ background: '#F0FAFB' }}>

      {/* Soft geometric blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.12) 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(8,145,178,0.08) 0%, transparent 70%)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(5,150,105,0.03) 0%, transparent 70%)' }} />
      </div>

      <div className="noise-dental absolute inset-0 pointer-events-none" />

      {/* Content grid — min-h-0 allows flex children to shrink below their content size */}
      <div className="relative z-10 flex-1 min-h-0 max-w-7xl mx-auto w-full px-5 lg:px-10 grid lg:grid-cols-2 gap-6 lg:gap-8 items-center pt-20 lg:pt-0">

        {/* LEFT — Text */}
        <motion.div style={{ y: textY }} className="flex flex-col">

          {/* Headline */}
          <div className="mb-4">
            {['Tu sonrisa,', 'nuestra', 'especialidad.'].map((line, i) => (
              <div key={i} style={{ overflow: 'hidden' }}>
                <motion.h1
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.3 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display font-bold text-dental-dark leading-none block"
                  style={{ fontSize: 'clamp(2.4rem, 4.8vw, 4.6rem)', letterSpacing: '-0.03em', lineHeight: 1.05,
                    color: i === 1 ? '#0891B2' : '#164E63' }}>
                  {line}
                </motion.h1>
              </div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="font-body text-dental-gray text-sm lg:text-base leading-relaxed mb-5 max-w-md">
            Más de 15 años transformando sonrisas en Barranquilla con tecnología de vanguardia, técnica precisa y una atención completamente personalizada.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="flex flex-wrap gap-3 mb-6">
            <a href="#cita" className="btn-primary">
              Agenda tu cita
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </a>
            <a href="#doctor" className="btn-outline">
              Conoce al Dr. Vega
            </a>
          </motion.div>

          {/* Trust pill */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1 }}
            className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {[0,1,2,3].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden"
                  style={{ background: `hsl(${200 + i * 20}, 60%, 70%)` }} />
              ))}
            </div>
            <div>
              <p className="font-display font-semibold text-dental-dark text-sm">+2.400 pacientes felices</p>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map((s) => (
                  <svg key={s} width="11" height="11" viewBox="0 0 24 24" fill="#F59E0B">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
                <span className="font-body text-dental-gray text-[10px] ml-1">4.9 en Google</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT — Doctor photo, height relative to available flex space */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: imgY }}
          className="relative hidden lg:flex items-center justify-center self-stretch min-h-0 py-4">

          {/* Background shape */}
          <div className="absolute inset-4 blob-shape"
            style={{ background: 'linear-gradient(135deg, rgba(8,145,178,0.08) 0%, rgba(34,211,238,0.12) 100%)' }} />

          {/* Doctor photo frame — fills available height */}
          <div className="relative h-full" style={{ maxWidth: '380px', width: '100%' }}>
            <div className="absolute inset-0 rounded-3xl overflow-hidden"
              style={{ border: '1px solid rgba(8,145,178,0.12)', boxShadow: '0 20px 60px rgba(8,145,178,0.15)' }}>
              <img
                src={image}
                alt="Dr. Andrés Vega — Odontólogo especialista"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-0 left-0 right-0 h-24"
                style={{ background: 'linear-gradient(to top, rgba(8,145,178,0.15), transparent)' }} />
            </div>

            {/* Floating badge: specialist */}
            <motion.div
              animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-6 top-10 card-dental px-4 py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                style={{ background: 'rgba(8,145,178,0.1)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0891B2" strokeWidth="1.5">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <div>
                <p className="font-display font-bold text-dental-dark text-xs leading-tight">Especialista Certificado</p>
                <p className="font-body text-dental-gray text-[10px]">Ortodoncia · Rehabilitación</p>
              </div>
            </motion.div>

            {/* Floating badge: experience */}
            <motion.div
              animate={{ y: [0, -4, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -right-6 bottom-20 card-dental px-4 py-3 text-center">
              <p className="font-display font-bold text-primary text-2xl leading-none">15+</p>
              <p className="font-display font-medium text-dental-dark text-xs mt-0.5">Años de</p>
              <p className="font-body text-dental-gray text-[10px]">experiencia</p>
            </motion.div>

            {/* Floating badge: reviews */}
            <motion.div
              animate={{ y: [0, -5, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -left-4 bottom-12 card-dental px-3 py-2 flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#F59E0B">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <div>
                <p className="font-display font-bold text-dental-dark text-sm leading-none">4.9</p>
                <p className="font-body text-dental-gray text-[9px]">312 reseñas</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Stats strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.1 }}
        className="relative z-10 w-full shrink-0"
        style={{ background: 'rgba(8,145,178,0.06)', borderTop: '1px solid rgba(8,145,178,0.1)' }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="flex items-stretch divide-x py-3"
            style={{ borderColor: 'rgba(8,145,178,0.1)' }}>
            {stats.map((s) => (
              <div key={s.label} className="flex-1 px-4 lg:px-8 flex flex-col items-center lg:items-start">
                <p className="font-display font-bold text-primary leading-none"
                  style={{ fontSize: 'clamp(1.2rem, 2.2vw, 1.75rem)' }}>{s.value}</p>
                <p className="font-display font-semibold text-dental-dark text-xs uppercase tracking-wider mt-0.5">{s.label}</p>
                <p className="font-body text-dental-gray text-[10px] hidden lg:block">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
