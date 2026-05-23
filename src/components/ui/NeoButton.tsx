import { motion, type HTMLMotionProps } from 'framer-motion'
import type { MouseEvent, ReactNode } from 'react'
import { WipHint, WIP_MESSAGE, type TooltipPlacement } from './WipHint'

type NeoButtonProps = Omit<HTMLMotionProps<'button'>, 'children'> & {
  children: ReactNode
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'md' | 'lg'
  wip?: boolean
  wipMessage?: string
  wipPlacement?: TooltipPlacement
}

export function NeoButton({
  children,
  variant = 'primary',
  size = 'lg',
  className = '',
  wip = false,
  wipMessage = WIP_MESSAGE,
  wipPlacement = 'top',
  onClick,
  ...props
}: NeoButtonProps) {
  const sizeClass =
    size === 'lg'
      ? 'px-8 py-4 text-sm sm:text-base'
      : 'px-6 py-3 text-sm'

  const variantClass = {
    primary:
      'bg-cred-cream text-cred-black border-cred-cream neopop-shadow hover:neopop-shadow-hover',
    outline:
      'bg-transparent text-cred-cream border-cred-cream/80 neopop-shadow-sm hover:bg-white/5',
    ghost: 'bg-white/5 text-cred-cream border-white/20 shadow-none hover:bg-white/10',
  }[variant]

  const wipClass = wip
    ? 'cursor-default opacity-95 hover:opacity-100'
    : ''

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (wip) {
      e.preventDefault()
      return
    }
    onClick?.(e)
  }

  const button = (
    <motion.button
      type="button"
      whileHover={wip ? undefined : { x: -2, y: -2 }}
      whileTap={wip ? undefined : { x: 2, y: 2 }}
      aria-disabled={wip || undefined}
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 rounded-sm border-2 font-display font-semibold uppercase tracking-wider transition-all ${sizeClass} ${variantClass} ${wipClass} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )

  if (wip) {
    return (
      <WipHint message={wipMessage} placement={wipPlacement}>
        {button}
      </WipHint>
    )
  }

  return button
}
