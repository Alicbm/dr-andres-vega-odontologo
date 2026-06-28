import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ScrollProgress from './components/ScrollProgress'
import WhatsApp from './components/WhatsApp'

const Doctor = lazy(() => import('./components/Doctor'))
const Services = lazy(() => import('./components/Services'))
const Experience = lazy(() => import('./components/Experience'))
const Gallery = lazy(() => import('./components/Gallery'))
const Testimonials = lazy(() => import('./components/Testimonials'))
const Location = lazy(() => import('./components/Location'))
const CTA = lazy(() => import('./components/CTA'))
const Footer = lazy(() => import('./components/Footer'))

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-24" style={{ background: '#F0FAFB' }}>
      <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin"
        style={{ borderColor: 'rgba(8,145,178,0.2)', borderTopColor: '#0891B2' }} />
    </div>
  )
}

export default function App() {
  return (
    <div className="font-body" style={{ background: '#F0FAFB', color: '#164E63' }}>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Suspense fallback={<SectionLoader />}><Doctor /></Suspense>
      <Suspense fallback={<SectionLoader />}><Services /></Suspense>
      <Suspense fallback={<SectionLoader />}><Experience /></Suspense>
      <Suspense fallback={<SectionLoader />}><Gallery /></Suspense>
      <Suspense fallback={<SectionLoader />}><Testimonials /></Suspense>
      <Suspense fallback={<SectionLoader />}><Location /></Suspense>
      <Suspense fallback={<SectionLoader />}><CTA /></Suspense>
      <Suspense fallback={<SectionLoader />}><Footer /></Suspense>
      <WhatsApp />
    </div>
  )
}
