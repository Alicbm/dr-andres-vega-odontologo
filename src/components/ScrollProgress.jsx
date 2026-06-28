import { useScroll, useSpring, motion } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 })
  return (
    <motion.div className="fixed top-0 left-0 right-0 z-[200] origin-left"
      style={{ scaleX, height: '3px', background: 'linear-gradient(to right, #0891B2, #22D3EE, #059669)' }} />
  )
}
