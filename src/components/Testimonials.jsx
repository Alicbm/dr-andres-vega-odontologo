import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const testimonials = [
  {
    id: 1,
    name: 'Valentina Restrepo',
    age: 28,
    city: 'Barranquilla',
    service: 'Ortodoncia Invisalign',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=85&fit=crop&crop=face',
    text: 'Llevaba años pensando en arreglar mis dientes y siempre lo dejaba. El Dr. Vega me mostró cómo quedaría el resultado antes de empezar — eso me convenció. Hoy llevo 14 meses con Invisalign y ya se nota el cambio increíble. Nunca pensé que sería tan cómodo.',
    stars: 5,
    highlight: 'Ver el resultado antes de empezar me convenció',
  },
  {
    id: 2,
    name: 'Carlos Andrés Pino',
    age: 42,
    city: 'Barranquilla',
    service: 'Implante Dental',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=85&fit=crop&crop=face',
    text: 'Perdí un diente en un accidente y estaba muy inseguro al respecto. Desde la primera consulta con el Dr. Vega sentí confianza total. El procedimiento fue mucho más sencillo de lo que esperaba, y ahora no me acuerdo cuál es el implante. Es perfecto.',
    stars: 5,
    highlight: 'No recuerdo cuál es el implante — es perfecto',
  },
  {
    id: 3,
    name: 'Laura Sofía Martínez',
    age: 35,
    city: 'Cartagena',
    service: 'Carillas de Porcelana',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=85&fit=crop&crop=face',
    text: 'Me hice 8 carillas para mi boda y el resultado fue espectacular. Todos los invitados me preguntaban qué había hecho con mis dientes. El Dr. Vega tiene una sensibilidad estética extraordinaria — entiende exactamente lo que uno quiere y lo lleva a otro nivel.',
    stars: 5,
    highlight: 'Todos me preguntaban qué había hecho con mis dientes',
  },
  {
    id: 4,
    name: 'Miguel Ángel Díaz',
    age: 55,
    city: 'Barranquilla',
    service: 'Rehabilitación Oral',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=85&fit=crop&crop=face',
    text: 'Necesitaba una rehabilitación completa — varios implantes y coronas en ambas arcadas. El Dr. Vega me explicó cada paso del proceso con paciencia y resultados excelentes. Puedo comer de todo sin molestias por primera vez en años. Cambió mi calidad de vida.',
    stars: 5,
    highlight: 'Cambió completamente mi calidad de vida',
  },
  {
    id: 5,
    name: 'Isabella Gómez',
    age: 22,
    city: 'Soledad',
    service: 'Blanqueamiento Zoom!',
    avatar: 'https://images.unsplash.com/photo-1488716820095-cbe80883c496?w=120&q=85&fit=crop&crop=face',
    text: 'En una sola sesión de 90 minutos mis dientes quedaron varios tonos más blancos. La sensibilidad fue mínima y el resultado duró mucho más de lo esperado. El consultorio es súper moderno y el equipo muy amable. Ya agendé mi seguimiento.',
    stars: 5,
    highlight: 'En 90 minutos, varios tonos más blanco',
  },
  {
    id: 6,
    name: 'Roberto Alvarado',
    age: 48,
    city: 'Barranquilla',
    service: 'Limpieza y Prevención',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=85&fit=crop&crop=face',
    text: 'Soy paciente del Dr. Vega hace 6 años. Vengo a mis limpiezas cada 6 meses y el cuidado es siempre impecable. Me enseñó a mantener mi higiene en casa de manera efectiva y mis dientes están mejor que cuando tenía 30 años. Se los recomiendo a todos.',
    stars: 5,
    highlight: 'Mis dientes están mejor que cuando tenía 30 años',
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#F59E0B">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [current, setCurrent] = useState(0)
  const [dir, setDir] = useState(1)

  useEffect(() => {
    const id = setInterval(() => {
      setDir(1)
      setCurrent(prev => (prev + 1) % testimonials.length)
    }, 5500)
    return () => clearInterval(id)
  }, [])

  const navigate = (idx) => {
    setDir(idx > current ? 1 : -1)
    setCurrent(idx)
  }

  const t = testimonials[current]

  return (
    <section id="testimonios" ref={ref} className="relative py-20 lg:py-28 overflow-hidden" style={{ background: '#164E63' }}>

      <div className="noise-dental absolute inset-0" />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(8,145,178,0.15) 0%, transparent 70%)' }} />
      <div className="divider-blue absolute top-0 left-0 right-0" />

      {/* Large decorative quote */}
      <div className="absolute top-8 left-10 pointer-events-none select-none"
        style={{ fontSize: '18rem', lineHeight: 1, color: 'rgba(8,145,178,0.06)', fontFamily: 'serif', fontWeight: 700 }}>
        "
      </div>

      <div className="relative max-w-4xl mx-auto px-5 lg:px-10">

        {/* Header */}
        <div className="text-center mb-12">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-3 mb-5">
            <div className="w-8 h-0.5 rounded-full" style={{ background: 'rgba(34,211,238,0.5)' }} />
            <span className="font-display font-semibold text-[10px] uppercase tracking-[0.2em]" style={{ color: '#22D3EE' }}>Testimonios</span>
            <div className="w-8 h-0.5 rounded-full" style={{ background: 'rgba(34,211,238,0.5)' }} />
          </motion.div>
          <div style={{ overflow: 'hidden' }}>
            <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold text-white leading-tight"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)', letterSpacing: '-0.02em' }}>
              Lo que dicen nuestros pacientes
            </motion.h2>
          </div>
        </div>

        {/* Main testimonial */}
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={current}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -dir * 40 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-10">

            {/* Avatar */}
            <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-5"
              style={{ border: '3px solid rgba(8,145,178,0.4)', boxShadow: '0 0 0 6px rgba(8,145,178,0.08)' }}>
              <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" loading="lazy" />
            </div>

            {/* Stars */}
            <div className="flex justify-center mb-4"><Stars count={t.stars} /></div>

            {/* Highlight quote */}
            <p className="font-display font-semibold text-primary-light text-lg lg:text-xl mb-5 italic"
              style={{ color: '#22D3EE' }}>
              "{t.highlight}"
            </p>

            {/* Full quote */}
            <p className="font-body text-white/75 text-base leading-relaxed max-w-2xl mx-auto mb-6">
              {t.text}
            </p>

            {/* Author */}
            <div>
              <p className="font-display font-semibold text-white text-base">{t.name}</p>
              <p className="font-body text-white/50 text-sm mt-0.5">{t.age} años · {t.city} · {t.service}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation dots */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => navigate(i)}
              className="transition-all duration-300 rounded-full cursor-pointer"
              style={{
                width: i === current ? '28px' : '8px',
                height: '8px',
                background: i === current ? '#22D3EE' : 'rgba(255,255,255,0.25)',
              }}
              aria-label={`Ir al testimonio ${i + 1}`}
            />
          ))}
        </div>

        {/* Mini cards — other testimonials */}
        <div className="grid grid-cols-3 gap-3 lg:gap-4">
          {[0, 1, 2].map((offset) => {
            const idx = (current + offset + 1) % testimonials.length
            const t2 = testimonials[idx]
            return (
              <motion.button
                key={t2.id}
                onClick={() => navigate(idx)}
                whileHover={{ scale: 1.02 }}
                className="p-4 rounded-2xl text-left cursor-pointer transition-all duration-200"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full overflow-hidden shrink-0">
                    <img src={t2.avatar} alt={t2.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-white text-[11px] leading-tight">{t2.name.split(' ')[0]}</p>
                    <Stars count={5} />
                  </div>
                </div>
                <p className="font-body text-white/50 text-[10px] leading-tight line-clamp-2">{t2.highlight}</p>
              </motion.button>
            )
          })}
        </div>

        {/* Google rating */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.7, duration: 0.7 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 p-5 rounded-2xl"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#fff' }}>
              <svg width="16" height="16" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map((s) => <svg key={s} width="12" height="12" viewBox="0 0 24 24" fill="#F59E0B"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>)}
                <span className="font-display font-bold text-white text-sm ml-1">4.9</span>
              </div>
              <p className="font-body text-white/50 text-[10px]">312 reseñas en Google</p>
            </div>
          </div>
          <a href="https://g.page/r/" target="_blank" rel="noopener noreferrer"
            className="font-display font-semibold text-xs uppercase tracking-wider cursor-pointer transition-colors duration-200"
            style={{ color: '#22D3EE', letterSpacing: '0.12em' }}>
            Ver reseñas en Google →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
