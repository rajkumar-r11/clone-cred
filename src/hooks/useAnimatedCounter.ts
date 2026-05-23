import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { inViewViewportTight } from '../lib/motion'

export function useAnimatedCounter(
  end: number,
  options?: { duration?: number; decimals?: number; replayKey?: number },
) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, inViewViewportTight)
  const [value, setValue] = useState(0)
  const duration = options?.duration ?? 2000
  const decimals = options?.decimals ?? 0
  const replayKey = options?.replayKey ?? 0

  useEffect(() => {
    const shouldRun = replayKey > 0 || isInView
    if (!shouldRun) return

    setValue(0)
    const start = performance.now()
    let frame: number

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(end * eased)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [isInView, end, duration, replayKey])

  const display =
    decimals > 0 ? value.toFixed(decimals) : Math.floor(value).toString()

  return { ref, display }
}
