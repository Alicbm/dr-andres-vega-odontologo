import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

export default function CTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
  const textY = useTransform(scrollYProgress, [0, 0.45], [60, 0])
  const textOpacity = useTransform(scrollYProgress, [0, 0.38], [0, 1])
  const headY = useTransform(scrollYProgress, [0.03, 0.48], [80, 0])
  const headOpacity = useTransform(scrollYProgress, [0.03, 0.4], [0, 1])
  const paraY = useTransform(scrollYProgress, [0.06, 0.52], [50, 0])
  const paraOpacity = useTransform(scrollYProgress, [0.06, 0.44], [0, 1])

  return (
    <section id="cita" ref={ref} className="relative overflow-hidden" style={{ minHeight: '520px' }}>

      {/* Background image */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <img
          src="https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=1920&q=85&fit=crop"
          alt="Consultorio dental moderno"
          loading="lazy"
          className="w-full h-full object-cover scale-110"
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(135deg, rgba(8,145,178,0.92) 0%, rgba(14,116,144,0.95) 100%)' }} />
      <div className="noise-dental absolute inset-0 z-10 pointer-events-none" />

      {/* Decorative circles */}
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full pointer-events-none z-10"
        style={{ border: '1px solid rgba(255,255,255,0.08)' }} />
      <div className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full pointer-events-none z-10"
        style={{ border: '1px solid rgba(255,255,255,0.06)' }} />

      <div className="relative z-20 max-w-4xl mx-auto px-5 lg:px-10 py-24 lg:py-32 text-center">

        {/* Label */}
        <motion.div style={{ y: textY, opacity: textOpacity }}
          className="inline-flex items-center gap-3 mb-6">
          <div className="w-6 h-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.4)' }} />
          <span className="font-display font-semibold text-[10px] text-white/70 uppercase tracking-[0.2em]">Consulta sin compromiso</span>
          <div className="w-6 h-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.4)' }} />
        </motion.div>

        {/* Heading */}
        <motion.h2
          style={{ y: headY, opacity: headOpacity,
            fontSize: 'clamp(2.8rem, 7vw, 6.5rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.05 }}
          className="font-display text-white leading-none mb-5">
          Tu sonrisa perfecta<br />
          <span style={{ color: '#BAE6FD' }}>empieza hoy.</span>
        </motion.h2>

        <motion.p
          style={{ y: paraY, opacity: paraOpacity }}
          className="font-body text-white/75 text-base lg:text-lg leading-relaxed max-w-lg mx-auto mb-10">
          Primera consulta de diagnóstico gratuita. Sin compromiso, sin letra pequeña. Solo la atención personalizada que tu caso merece.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">

          <motion.a
            href="https://wa.me/573172823206?text=Hola%20Dr.%20Vega!%20Quiero%20agendar%20mi%20consulta%20de%20diagnóstico%20gratuita."
            target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.05, backgroundColor: '#fff' }} whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-display font-semibold text-sm cursor-pointer transition-all duration-300"
            style={{ background: '#FFFFFF', color: '#0891B2', boxShadow: '0 8px 30px rgba(0,0,0,0.15)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#0891B2">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.553 4.107 1.52 5.83L0 24l6.335-1.52A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.814 9.814 0 0 1-5.007-1.364l-.36-.213-3.726.977.997-3.645-.234-.375A9.81 9.81 0 0 1 2.182 12c0-5.42 4.398-9.818 9.818-9.818 5.42 0 9.818 4.398 9.818 9.818 0 5.42-4.398 9.818-9.818 9.818z" />
            </svg>
            Agendar por WhatsApp
          </motion.a>

          <motion.a href="tel:+573172823206"
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-display font-semibold text-sm text-white cursor-pointer"
            style={{ border: '1.5px solid rgba(255,255,255,0.35)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.9 12.82 19.79 19.79 0 0 1 1.87 4.3 2 2 0 0 1 3.84 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.98-.98a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            Llamar ahora
          </motion.a>
        </motion.div>

        {/* Reassurance badges */}
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.8, duration: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-5">
          {['Primera consulta gratis', 'Sin listas de espera', 'Tecnología de punta', '15 años de experiencia'].map((b) => (
            <div key={b} className="flex items-center gap-2">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(186,230,253,0.9)" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span className="font-body text-white/70 text-xs">{b}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
