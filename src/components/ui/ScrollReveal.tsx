import type { ReactNode, CSSProperties } from 'react'

type ScrollRevealProps = {
  children: ReactNode
  className?: string
  speed?: number
  delay?: number
  style?: CSSProperties
}

export function ScrollReveal({
  children,
  className = '',
  speed = 0,
  delay,
  style,
}: ScrollRevealProps) {
  return (
    <div
      data-scroll
      data-scroll-speed={speed}
      {...(delay !== undefined ? { 'data-scroll-delay': delay } : {})}
      className={className}
      style={style}
    >
      {children}
    </div>
  )
}
