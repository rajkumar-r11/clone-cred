import type { MouseEvent, ReactNode } from 'react'

const WIP_MESSAGE = 'Work in progress'

type TooltipPlacement = 'top' | 'bottom'

type WipHintProps = {
  children: ReactNode
  message?: string
  className?: string
  block?: boolean
  placement?: TooltipPlacement
}

const tooltipStyles: Record<
  TooltipPlacement,
  { bubble: string; arrow: string }
> = {
  top: {
    bubble:
      'bottom-[calc(100%+8px)] group-hover/wip:-translate-y-0.5',
    arrow:
      'top-full border-[5px] border-transparent border-t-cred-elevated',
  },
  bottom: {
    bubble:
      'top-[calc(100%+8px)] group-hover/wip:translate-y-0.5',
    arrow:
      'bottom-full border-[5px] border-transparent border-b-cred-elevated',
  },
}

export function WipHint({
  children,
  message = WIP_MESSAGE,
  className = '',
  block = false,
  placement = 'top',
}: WipHintProps) {
  const wrapClass = block
    ? 'group/wip relative block w-full'
    : 'group/wip relative inline-flex max-w-full'

  const { bubble, arrow } = tooltipStyles[placement]

  return (
    <span className={`${wrapClass} ${className}`}>
      {children}
      <span
        role="tooltip"
        className={`pointer-events-none absolute left-1/2 z-[200] -translate-x-1/2 whitespace-nowrap rounded border border-cred-gold/35 bg-cred-elevated px-3 py-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.15em] text-cred-gold opacity-0 shadow-lg shadow-black/40 transition-all duration-200 group-hover/wip:opacity-100 ${bubble}`}
      >
        {message}
        <span
          className={`absolute left-1/2 -translate-x-1/2 ${arrow}`}
          aria-hidden
        />
      </span>
    </span>
  )
}

type WipLinkProps = {
  href?: string
  children: ReactNode
  className?: string
  message?: string
  placement?: TooltipPlacement
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void
}

export function WipLink({
  href = '#',
  children,
  className = '',
  message = WIP_MESSAGE,
  placement = 'top',
  onClick,
}: WipLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    onClick?.(e)
  }

  return (
    <WipHint
      className={className}
      block={false}
      message={message}
      placement={placement}
    >
      <a
        href={href}
        onClick={handleClick}
        className={`cursor-default ${className}`}
      >
        {children}
      </a>
    </WipHint>
  )
}

export { WIP_MESSAGE }
export type { TooltipPlacement }
