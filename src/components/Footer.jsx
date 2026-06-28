import { motion } from 'framer-motion'

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Doctor', href: '#doctor' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Casos', href: '#casos' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Ubicación', href: '#ubicacion' },
]

const SOCIAL = [
  {
    name: 'Instagram', href: 'https://instagram.com/',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>,
  },
  {
    name: 'WhatsApp', href: 'https://wa.me/573172823206',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.12.553 4.107 1.52 5.83L0 24l6.335-1.52A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.814 9.814 0 0 1-5.007-1.364l-.36-.213-3.726.977.997-3.645-.234-.375A9.81 9.81 0 0 1 2.182 12c0-5.42 4.398-9.818 9.818-9.818 5.42 0 9.818 4.398 9.818 9.818 0 5.42-4.398 9.818-9.818 9.818z" /></svg>,
  },
  {
    name: 'Facebook', href: 'https://facebook.com/',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>,
  },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ background: '#0C4A6E' }}>

      {/* Subtle pattern */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle, rgba(34,211,238,0.06) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }} />
      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(8,145,178,0.12) 0%, transparent 70%)' }} />

      {/* Top divider */}
      <div className="h-0.5 w-full" style={{ background: 'linear-gradient(to right, transparent, rgba(34,211,238,0.3), transparent)' }} />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-10 pt-14 pb-8">

        {/* Big typography */}
        <div className="relative mb-10">
          <p className="font-display font-bold text-white select-none leading-none pointer-events-none"
            style={{ fontSize: 'clamp(4rem, 15vw, 14rem)', letterSpacing: '-0.05em', opacity: 0.06, lineHeight: 0.9 }}>
            DR. VEGA
          </p>
          {/* Floating logo over it */}
          <div className="absolute inset-0 flex items-center">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: 'rgba(8,145,178,0.2)', border: '1px solid rgba(8,145,178,0.3)' }}>
                <svg width="24" height="24" viewBox="0 0 40 40" fill="none">
                  <path d="M20 4C13 4 7 10 7 18c0 5 2.5 9 6 11.5l1.5 4.5s1 2 5.5 2 5.5-2 5.5-2l1.5-4.5C31 27 33.5 23 33.5 18c0-8-6-14-13.5-14z" fill="#22D3EE" opacity="0.2" />
                  <path d="M20 4C13 4 7 10 7 18c0 5 2.5 9 6 11.5l1.5 4.5s1 2 5.5 2 5.5-2 5.5-2l1.5-4.5C31 27 33.5 23 33.5 18c0-8-6-14-13.5-14z" stroke="#22D3EE" strokeWidth="1.5" />
                  <path d="M15 18h10M20 13v10" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <p className="font-display font-bold text-white text-xl leading-tight">Dr. Andrés Vega</p>
                <p className="font-body text-white/50 text-xs">Especialista en Ortodoncia e Implantología</p>
              </div>
            </div>
          </div>
        </div>

        {/* Grid content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* About col */}
          <div>
            <p className="font-body text-white/55 text-sm leading-relaxed mb-5">
              Más de 15 años transformando sonrisas en Barranquilla con ortodoncia de precisión, implantes y odontología estética de vanguardia.
            </p>
            <div className="flex gap-3">
              {SOCIAL.map((s) => (
                <motion.a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)' }}
                  aria-label={s.name}>
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation col */}
          <div>
            <p className="font-display font-semibold text-white/80 text-xs uppercase tracking-widest mb-5" style={{ letterSpacing: '0.18em' }}>
              Navegación
            </p>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href}
                    className="font-body text-white/50 text-sm hover:text-white transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-3.5 h-px transition-all duration-200 group-hover:w-5" style={{ background: '#22D3EE' }} />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact col */}
          <div>
            <p className="font-display font-semibold text-white/80 text-xs uppercase tracking-widest mb-5" style={{ letterSpacing: '0.18em' }}>
              Contacto
            </p>
            <ul className="flex flex-col gap-3">
              {[
                { icon: '📍', text: 'Calle 93 #49-30, Piso 2\nEdificio Buenavista, Barranquilla' },
                { icon: '📞', text: '+57 317 282 3206' },
                { icon: '✉️', text: 'alicbarandicamejia@gmail.com' },
                { icon: '🕐', text: 'Lun–Vie: 8am–6pm · Sáb: 8am–1pm' },
              ].map((item) => (
                <li key={item.text} className="flex items-start gap-3">
                  <span className="text-sm shrink-0 mt-0.5">{item.icon}</span>
                  <p className="font-body text-white/50 text-sm leading-relaxed whitespace-pre-line">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px mb-6" style={{ background: 'rgba(255,255,255,0.07)' }} />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-white/30 text-xs">
            © {new Date().getFullYear()} Dr. Andrés Vega — Todos los derechos reservados.
          </p>
          <a href="https://alicbarandicadev.vercel.app/" target="_blank" rel="noopener noreferrer"
            className="font-body text-white/30 text-[10px] hover:text-cyan-400 transition-colors duration-300">
            Dev. <span className="font-semibold">Alic Barandica</span>
          </a>
          <div className="flex items-center gap-4">
            <a href="#" className="font-body text-white/30 hover:text-white/60 text-xs transition-colors duration-200">Política de privacidad</a>
            <span className="text-white/20">·</span>
            <a href="#" className="font-body text-white/30 hover:text-white/60 text-xs transition-colors duration-200">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
