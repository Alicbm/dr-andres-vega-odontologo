import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const services = [
  {
    id: 'ortodoncia',
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>,
    title: 'Ortodoncia',
    short: 'Brackets e Invisalign para una sonrisa perfectamente alineada.',
    desc: 'Ofrecemos ortodoncia tradicional con brackets metálicos o cerámicos, y la innovadora alternativa invisible con Invisalign. Cada tratamiento se planifica digitalmente para predecir el resultado final antes de comenzar.',
    duration: '12–24 meses', price: 'Desde $2.500.000',
    benefits: ['Planificación 3D digital', 'Opción invisible (Invisalign)', 'Seguimiento mensual', 'Retención incluida'],
    color: '#0891B2',
    wamsg: 'Hola Dr. Vega, me interesa consultar sobre Ortodoncia.',
  },
  {
    id: 'implantes',
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" /></svg>,
    title: 'Implantes Dentales',
    short: 'Reemplaza dientes perdidos con resultados naturales y permanentes.',
    desc: 'Los implantes de titanio son la solución más natural y duradera para reemplazar dientes. Integrados al hueso, funcionan y se sienten como dientes propios. Trabajamos con marcas premium certificadas internacionalmente.',
    duration: '3–6 meses', price: 'Desde $3.800.000',
    benefits: ['Titanio grado médico', 'Planificación con CBCT 3D', 'Corona de porcelana incluida', 'Garantía 10 años'],
    color: '#059669',
    wamsg: 'Hola Dr. Vega, me interesa consultar sobre Implantes Dentales.',
  },
  {
    id: 'blanqueamiento',
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" /></svg>,
    title: 'Blanqueamiento Dental',
    short: 'Varios tonos más blanco en una sola sesión clínica.',
    desc: 'Utilizamos el sistema Zoom! y láser profesional para resultados que pueden aclarar entre 6 y 10 tonos en una sola sesión de 90 minutos. También disponemos de kits personalizados para uso domiciliario.',
    duration: '1–2 sesiones', price: 'Desde $450.000',
    benefits: ['Sistema Zoom! LED', 'Hasta 10 tonos más blanco', 'Kit de mantenimiento', 'Sensibilidad mínima'],
    color: '#F59E0B',
    wamsg: 'Hola Dr. Vega, me interesa consultar sobre Blanqueamiento Dental.',
  },
  {
    id: 'carillas',
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
    title: 'Carillas de Porcelana',
    short: 'La solución estética definitiva para una sonrisa de película.',
    desc: 'Las carillas son láminas ultrafinas de porcelana que se adhieren a la superficie del diente, corrigiendo forma, color, tamaño y posición. Un cambio radical de tu sonrisa con mínima invasión.',
    duration: '2–3 semanas', price: 'Desde $900.000/unidad',
    benefits: ['Porcelana feldespática premium', 'Diseño de sonrisa digital', 'Mínimo desgaste dental', 'Resultado inmediato'],
    color: '#8B5CF6',
    wamsg: 'Hola Dr. Vega, me interesa consultar sobre Carillas de Porcelana.',
  },
  {
    id: 'odontopediatria',
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>,
    title: 'Odontopediatría',
    short: 'Cuidado dental especializado para los más pequeños del hogar.',
    desc: 'Creamos un ambiente amigable y seguro para que los niños tengan una experiencia positiva desde su primera visita. Tratamos desde sellantes preventivos hasta corrección de hábitos y ortopedia maxilar.',
    duration: 'Control cada 6 meses', price: 'Desde $80.000',
    benefits: ['Ambiente pediátrico', 'Sellantes preventivos', 'Flúor profesional', 'Educación de hábitos'],
    color: '#EC4899',
    wamsg: 'Hola Dr. Vega, me interesa consultar sobre Odontopediatría.',
  },
  {
    id: 'rehabilitacion',
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /></svg>,
    title: 'Rehabilitación Oral',
    short: 'Restauración completa de la función y estética dental.',
    desc: 'Para casos complejos de pérdida dental severa, desgaste o enfermedad periodontal. Diseñamos un plan integral que puede incluir implantes, prótesis, coronas, carillas y tratamiento periodontal para devolverte una boca sana y funcional.',
    duration: 'Variable', price: 'Presupuesto personalizado',
    benefits: ['Diagnóstico integral', 'Plan multidisciplinario', 'Prótesis fija o removible', 'Seguimiento post-tratamiento'],
    color: '#0891B2',
    wamsg: 'Hola Dr. Vega, me interesa consultar sobre Rehabilitación Oral.',
  },
  {
    id: 'limpieza',
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm0-11a3 3 0 0 0-3 3h6a3 3 0 0 0-3-3z" /></svg>,
    title: 'Limpieza y Prevención',
    short: 'La base de una boca sana: limpieza profesional y control de placa.',
    desc: 'La profilaxis dental profesional elimina el sarro y placa acumulada que el cepillado diario no puede eliminar. Incluye ultrasonido, pulido y aplicación de flúor. Recomendada cada 6 meses.',
    duration: '45–60 minutos', price: 'Desde $120.000',
    benefits: ['Ultrasonido + Air-flow', 'Aplicación de flúor', 'Instrucción de higiene', 'Diagnóstico preventivo'],
    color: '#059669',
    wamsg: 'Hola Dr. Vega, me interesa una Limpieza Dental.',
  },
  {
    id: 'cirugia',
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5z" /><path d="M20.5 10H19V8.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" /><path d="M9.5 14c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5S8 21.33 8 20.5v-5c0-.83.67-1.5 1.5-1.5z" /><path d="M3.5 14H5v1.5c0 .83-.67 1.5-1.5 1.5S2 16.33 2 15.5 2.67 14 3.5 14z" /><line x1="7" y1="10" x2="17" y2="10" /><line x1="7" y1="14" x2="17" y2="14" /></svg>,
    title: 'Cirugía Oral',
    short: 'Extracciones y procedimientos quirúrgicos con mínima molestia.',
    desc: 'Realizamos extracciones simples y complejas, exodoncias de cordales incluidas, con anestesia local de alta calidad. Técnica atraumática para reducir el tiempo de recuperación y el malestar postoperatorio.',
    duration: '30–90 minutos', price: 'Desde $180.000',
    benefits: ['Técnica atraumática', 'Anestesia sin dolor', 'Control postoperatorio', 'Sedación disponible'],
    color: '#64748B',
    wamsg: 'Hola Dr. Vega, me interesa consultar sobre Cirugía Oral.',
  },
]

function ServiceModal({ svc, onClose }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose} className="fixed inset-0 z-[150] flex items-end sm:items-center justify-center p-4"
      style={{ background: 'rgba(14,116,144,0.2)', backdropFilter: 'blur(8px)' }}>
      <motion.div
        initial={{ y: '40%', opacity: 0, scale: 0.97 }} animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: '20%', opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl w-full max-w-lg overflow-hidden"
        style={{ boxShadow: '0 24px 80px rgba(8,145,178,0.2)' }}>

        {/* Header */}
        <div className="p-6 pb-5" style={{ borderBottom: `3px solid ${svc.color}`, background: `${svc.color}08` }}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{ background: `${svc.color}12`, color: svc.color }}>
                {svc.icon}
              </div>
              <div>
                <p className="font-display font-bold text-dental-dark text-xl">{svc.title}</p>
                <div className="flex gap-3 mt-1">
                  <span className="font-body text-xs" style={{ color: '#64748B' }}>⏱ {svc.duration}</span>
                  <span className="font-display font-semibold text-xs" style={{ color: svc.color }}>{svc.price}</span>
                </div>
              </div>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-colors duration-200"
              style={{ background: 'rgba(0,0,0,0.06)' }} aria-label="Cerrar">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          <p className="font-body text-dental-gray text-sm leading-relaxed mb-5">{svc.desc}</p>
          <div className="mb-6">
            <p className="font-display font-semibold text-dental-dark text-sm uppercase tracking-wide mb-3"
              style={{ letterSpacing: '0.1em' }}>Incluye:</p>
            <ul className="grid grid-cols-2 gap-2">
              {svc.benefits.map((b) => (
                <li key={b} className="flex items-center gap-2 font-body text-dental-gray text-sm">
                  <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: `${svc.color}12` }}>
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke={svc.color} strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <motion.a href={`https://wa.me/573172823206?text=${encodeURIComponent(svc.wamsg)}`}
            target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center gap-2.5 w-full py-4 rounded-2xl font-display font-semibold text-white text-sm cursor-pointer"
            style={{ background: svc.color, boxShadow: `0 4px 16px ${svc.color}35` }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.553 4.107 1.52 5.83L0 24l6.335-1.52A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.814 9.814 0 0 1-5.007-1.364l-.36-.213-3.726.977.997-3.645-.234-.375A9.81 9.81 0 0 1 2.182 12c0-5.42 4.398-9.818 9.818-9.818 5.42 0 9.818 4.398 9.818 9.818 0 5.42-4.398 9.818-9.818 9.818z" />
            </svg>
            Consultar por WhatsApp
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [modal, setModal] = useState(null)

  return (
    <section id="servicios" ref={ref} className="relative py-20 lg:py-28" style={{ background: '#F0FAFB' }}>

      <div className="divider-blue absolute top-0 left-0 right-0" />
      <div className="noise-dental absolute inset-0 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
              className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 rounded-full" style={{ background: '#0891B2' }} />
              <span className="label-tag">Nuestros servicios</span>
            </motion.div>
            <div style={{ overflow: 'hidden' }}>
              <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold text-dental-dark leading-none"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}>
                Todo lo que tu
              </motion.h2>
            </div>
            <div style={{ overflow: 'hidden' }}>
              <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold leading-none"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', letterSpacing: '-0.02em', color: '#0891B2' }}>
                sonrisa necesita
              </motion.h2>
            </div>
          </div>
          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4, duration: 0.7 }}
            className="font-body text-dental-gray text-base leading-relaxed max-w-sm lg:text-right">
            Toca cada servicio para ver detalles, duración, qué incluye y consultar directamente con el doctor.
          </motion.p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((svc, i) => (
            <motion.button
              key={svc.id}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, boxShadow: '0 12px 36px rgba(8,145,178,0.12)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setModal(svc)}
              className="card-dental p-6 text-left cursor-pointer transition-all duration-300 group"
              style={{ background: '#FFFFFF' }}>

              {/* Icon */}
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-colors duration-300"
                style={{ background: `${svc.color}10`, color: svc.color }}>
                {svc.icon}
              </div>

              <h3 className="font-display font-semibold text-dental-dark text-base mb-2 group-hover:text-primary transition-colors duration-200">
                {svc.title}
              </h3>
              <p className="font-body text-dental-gray text-sm leading-relaxed mb-4">{svc.short}</p>

              <div className="flex items-center justify-between">
                <span className="font-display font-semibold text-xs" style={{ color: svc.color }}>{svc.price}</span>
                <div className="w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${svc.color}10`, color: svc.color }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.9, duration: 0.7 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 p-6 rounded-2xl"
          style={{ background: 'rgba(8,145,178,0.05)', border: '1px solid rgba(8,145,178,0.1)' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0891B2" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" />
          </svg>
          <p className="font-body text-dental-gray text-sm text-center">
            Primera consulta de diagnóstico gratuita para nuevos pacientes.
            <a href="#cita" className="font-semibold text-primary hover:underline ml-1">Agenda la tuya →</a>
          </p>
        </motion.div>
      </div>

      <AnimatePresence>
        {modal && <ServiceModal svc={modal} onClose={() => setModal(null)} />}
      </AnimatePresence>
    </section>
  )
}
