import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { entrance, entranceTransition } from '../../lib/motion'
import { WIP_MESSAGE } from './WipHint'

export function GlassCard({
  children,
  className = '',
  delay = 0,
  wip = false,
  wipMessage = WIP_MESSAGE,
}: {
  children: ReactNode
  className?: string
  delay?: number
  wip?: boolean
  wipMessage?: string
}) {
  return (
    <motion.div
      initial={entrance.initial}
      animate={entrance.animate}
      transition={entranceTransition(delay)}
      whileHover={wip ? undefined : { y: -4, transition: { duration: 0.2 } }}
      className={`group/wip-card glass-panel relative overflow-hidden rounded-2xl p-6 sm:p-8 ${
        wip ? 'cursor-default' : ''
      } ${className}`}
    >
      {children}
      {wip && (
        <div
          className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-cred-black/75 opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/wip-card:opacity-100"
          aria-hidden
        >
          <span className="rounded border border-cred-gold/40 bg-cred-elevated px-4 py-2 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-cred-gold">
            {wipMessage}
          </span>
        </div>
      )}
    </motion.div>
  )
}
