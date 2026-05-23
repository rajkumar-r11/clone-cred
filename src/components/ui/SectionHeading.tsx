import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { entrance, entranceTransition } from '../../lib/motion'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: {
  eyebrow?: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <motion.div
      initial={entrance.initial}
      animate={entrance.animate}
      transition={entranceTransition()}
      className={`mb-8 max-w-2xl sm:mb-10 ${alignClass}`}
    >
      {eyebrow && (
        <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.2em] text-cred-gold">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-cred-muted sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  )
}
