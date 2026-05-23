import { motion } from 'framer-motion'
import { useScroll } from '../../context/ScrollContext'

export function ScrollProgress() {
  const { scrollProgress } = useScroll()

  return (
    <motion.div
      className="fixed left-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-cred-purple via-cred-gold to-cred-teal"
      style={{ scaleX: scrollProgress, width: '100%' }}
      aria-hidden
    />
  )
}
